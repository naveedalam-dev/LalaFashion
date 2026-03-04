import { useState } from 'react';
import { useOrderStore, type Order } from '../store/useOrderStore';
import { Button } from '../components/ui/Button';
import { Search, Package, MapPin, Calendar, CreditCard } from 'lucide-react';
import { formatPrice } from '../lib/currency';

export default function TrackOrder() {
    const { trackOrder } = useOrderStore();
    const [orderId, setOrderId] = useState('');
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [order, setOrder] = useState<Order | null>(null);

    const handleTrack = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setOrder(null);

        if (!orderId.trim() || !email.trim()) {
            setError('Please provide both Order Reference Number and Email Address.');
            return;
        }

        setIsLoading(true);
        const result = await trackOrder(orderId.trim(), email.trim());
        setIsLoading(false);

        if (result) {
            setOrder(result);
        } else {
            setError('Order not found. Please check your details and try again.');
        }
    };

    return (
        <div className="min-h-screen pt-32 pb-24 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">

                <div className="text-center mb-16">
                    <h1 className="font-serif text-4xl md:text-5xl mb-4">Track Your Order</h1>
                    <p className="text-muted max-w-2xl mx-auto">
                        Enter your order reference number and the email address used during checkout to view the current status of your luxury pieces.
                    </p>
                </div>

                {/* Tracking Form */}
                <div className="bg-white/5 border border-white/10 p-6 md:p-8 max-w-2xl mx-auto mb-16">
                    <form onSubmit={handleTrack} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-muted">Order Reference Number</label>
                            <input
                                type="text"
                                value={orderId}
                                onChange={(e) => setOrderId(e.target.value)}
                                placeholder="e.g. 012345...."
                                className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-muted">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="e.g. contact@example.com"
                                className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors"
                                required
                            />
                        </div>

                        {error && (
                            <p className="text-red-400 text-sm mt-4">{error}</p>
                        )}

                        <Button type="submit" className="w-full flex items-center justify-center gap-2 mt-4" disabled={isLoading}>
                            {isLoading ? 'Searching...' : (
                                <>
                                    <Search size={18} />
                                    Track Order
                                </>
                            )}
                        </Button>
                    </form>
                </div>

                {/* Order Results */}
                {order && (
                    <div className="space-y-8 animate-fade-in">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-white/10">
                            <div>
                                <p className="text-xs uppercase tracking-widest text-muted mb-1">Order Status</p>
                                <div className="inline-block px-4 py-2 bg-accent/20 border border-accent/20 text-accent text-sm uppercase tracking-widest rounded-sm font-bold">
                                    {order.status}
                                </div>
                            </div>
                            <div className="text-left md:text-right">
                                <p className="text-xs uppercase tracking-widest text-muted mb-1">Order Date</p>
                                <p className="font-serif text-xl tracking-wide flex items-center gap-2 justify-start md:justify-end">
                                    <Calendar size={18} className="text-accent" />
                                    {new Date(order.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {/* Items Purchased */}
                            <div className="space-y-6">
                                <h3 className="text-sm uppercase tracking-widest text-muted flex items-center gap-2 mb-6">
                                    <Package size={16} /> Purchased Details
                                </h3>
                                <div className="space-y-4">
                                    {order.items.map((item: any, idx: number) => (
                                        <div key={`${item.id}-${idx}`} className="flex gap-4">
                                            <div className="w-20 h-24 bg-white/5 border border-white/10 shrink-0 p-2">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1 py-1">
                                                <p className="font-serif text-lg leading-tight mb-1">{item.name}</p>
                                                <p className="text-xs text-muted uppercase tracking-wider mb-2">{item.brand}</p>
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-muted">Qty: {item.quantity}</span>
                                                    <span>{formatPrice(item.price)}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="pt-6 border-t border-white/10">
                                    <div className="flex justify-between items-center bg-white/5 p-4 rounded-sm">
                                        <span className="font-serif text-xl">Total Paid</span>
                                        <span className="font-serif text-2xl text-accent">{formatPrice(order.total)}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Customer Details */}
                            <div className="space-y-8 bg-white/5 border border-white/10 p-6 md:p-8 h-fit">
                                <div>
                                    <h3 className="text-sm uppercase tracking-widest text-muted flex items-center gap-2 mb-4">
                                        <MapPin size={16} /> Contact Details
                                    </h3>
                                    <div className="space-y-1 text-sm text-gray-300">
                                        <p className="font-medium text-white text-base">{order.customerName}</p>
                                        <p>{order.email}</p>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-sm uppercase tracking-widest text-muted flex items-center gap-2 mb-4">
                                        <CreditCard size={16} /> Payment Method
                                    </h3>
                                    <div className="space-y-1 text-sm text-gray-300">
                                        <p>Easypaisa Processing</p>
                                        <p className="text-muted text-xs">Payment was secured online.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
