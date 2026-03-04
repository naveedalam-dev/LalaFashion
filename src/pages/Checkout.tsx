import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useOrderStore } from '../store/useOrderStore';
import { Button } from '../components/ui/Button';
import { formatPrice } from '../lib/currency';

export default function Checkout() {
    const { items, getCartTotal, clearCart } = useCartStore();
    const { addOrder } = useOrderStore();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        postalCode: '',
        phone: '',
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const total = getCartTotal();
    const taxes = total * 0.08; // Mock 8% tax
    const shipping = total > 500 ? 0 : 25; // Free shipping over $500
    const finalTotal = total + taxes + shipping;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (items.length === 0) return;

        setIsSubmitting(true);

        try {
            const fullName = `${formData.firstName} ${formData.lastName}`.trim();

            const orderId = await addOrder(
                {
                    customerName: fullName || 'Guest Customer',
                    email: formData.email || 'guest@example.com',
                    total: finalTotal,
                    items: [...items],
                },
                {
                    shippingAddress: {
                        firstName: formData.firstName,
                        lastName: formData.lastName,
                        address: formData.address,
                        city: formData.city,
                        postalCode: formData.postalCode
                    },
                    phone: formData.phone
                }
            );

            clearCart();
            setIsSubmitting(false);
            navigate('/order-confirmation', { state: { orderId } });
        } catch (error) {
            console.error("Checkout failed:", error);
            setIsSubmitting(false);
            alert("Failed to process order. Please try again.");
        }
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen pt-32 pb-24 text-center">
                <h1 className="font-serif text-3xl mb-4">Your Cart is Empty</h1>
                <p className="text-muted mb-8">Add items to your cart to proceed with checkout.</p>
                <Link to="/">
                    <Button>Return to Shop</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-24 bg-background">
            <div className="container mx-auto px-4 max-w-6xl">
                <h1 className="font-serif text-3xl md:text-4xl mb-12">Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Form Section */}
                    <div className="lg:col-span-7 space-y-8">
                        <form id="checkout-form" onSubmit={handleSubmit} className="space-y-8">
                            {/* Contact Info */}
                            <div className="space-y-4">
                                <h2 className="text-xl font-serif">Contact Information</h2>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                                />
                            </div>

                            {/* Shipping Info */}
                            <div className="space-y-4">
                                <h2 className="text-xl font-serif">Shipping Address</h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        name="firstName"
                                        required
                                        placeholder="First Name"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                                    />
                                    <input
                                        type="text"
                                        name="lastName"
                                        required
                                        placeholder="Last Name"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                                    />
                                </div>
                                <input
                                    type="text"
                                    name="address"
                                    required
                                    placeholder="Address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                                />
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        name="city"
                                        required
                                        placeholder="City"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                                    />
                                    <input
                                        type="text"
                                        name="postalCode"
                                        required
                                        placeholder="Postal Code"
                                        value={formData.postalCode}
                                        onChange={handleInputChange}
                                        className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                                    />
                                </div>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    placeholder="Phone Number (e.g. 03xx-xxxxxxx)"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="w-full bg-white/5 border border-white/20 px-4 py-3 focus:outline-none focus:border-accent transition-colors"
                                />
                            </div>

                            {/* Delivery & Payment Policy */}
                            <div className="space-y-4">
                                <h2 className="text-xl font-serif">Delivery & Payment Policy</h2>
                                <div className="bg-white/5 border border-white/20 p-6 space-y-4 text-sm text-muted">
                                    <h3 className="text-white font-serif text-lg mb-2">Delivery & Advance Payment Policy – LALA Fashion</h3>
                                    <p>At LALA Fashion, we maintain a transparent and secure ordering process for all customers across Pakistan.</p>

                                    <h4 className="text-white font-serif mt-6 mb-2">Advance Payment Requirement</h4>
                                    <p>A non-refundable advance payment of PKR 300 is required to confirm every order.</p>
                                    <p>This amount is collected prior to dispatch as part of our order verification policy.</p>
                                    <p>The advance payment is adjusted in the total order amount.</p>

                                    <h4 className="text-white font-serif mt-6 mb-2">Purpose of Advance Payment</h4>
                                    <ul className="list-disc pl-5 space-y-1">
                                        <li>To ensure serious and confirmed orders</li>
                                        <li>To reduce fake or unconfirmed bookings</li>
                                        <li>To cover initial processing and packaging arrangements</li>
                                    </ul>

                                    <h4 className="text-white font-serif mt-6 mb-2">Remaining Payment</h4>
                                    <p>The remaining balance is payable upon delivery (Cash on Delivery).</p>

                                    <h4 className="text-white font-serif mt-6 mb-2">Important Note</h4>
                                    <p>Orders are processed and dispatched only after the PKR 300 advance payment has been received and confirmed.</p>
                                    <p>Thank you for choosing LALA Fashion.</p>

                                    <div className="mt-8 pt-6 border-t border-white/20">
                                        <p className="font-serif text-white mb-2 text-lg">Payment Method:</p>
                                        <p className="text-accent tracking-widest uppercase mb-4 font-bold">Easypaisa | JazzCash</p>
                                        <div className="bg-white/10 p-4 inline-block rounded-sm">
                                            <p className="text-xl md:text-2xl text-white tracking-widest font-mono">📱 03392255235</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-5 bg-white/5 border border-white/10 p-6 md:p-8 lg:sticky lg:top-32">
                        <h2 className="font-serif text-2xl mb-6">Order Summary</h2>

                        <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
                            {items.map(item => (
                                <div key={`${item.id}-${item.variant}`} className="flex gap-4">
                                    <div className="w-20 h-20 bg-background border border-white/10 shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-serif text-sm leading-tight">{item.name}</p>
                                        <p className="text-xs text-muted uppercase tracking-wider mb-1">{item.brand}</p>
                                        <div className="flex justify-between items-center text-sm">
                                            <span>Qty: {item.quantity}</span>
                                            <span>{formatPrice(item.price * item.quantity)}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-3 border-t border-white/10 pt-6 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted">Subtotal</span>
                                <span>{formatPrice(total)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted">Shipping</span>
                                <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted">Estimated Tax</span>
                                <span>{formatPrice(taxes)}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center border-t border-white/10 pt-6 mt-6">
                            <span className="font-serif text-xl">Total</span>
                            <span className="font-serif text-2xl">{formatPrice(finalTotal)}</span>
                        </div>

                        <Button
                            type="submit"
                            form="checkout-form"
                            className="w-full py-4 text-base mt-8"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Processing...' : `Pay ${formatPrice(finalTotal)}`}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
