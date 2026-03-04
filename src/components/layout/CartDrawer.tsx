import { useEffect } from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../../store/useCartStore';
import { useUIStore } from '../../store/useUIStore';
import { Button } from '../ui/Button';
import { formatPrice } from '../../lib/currency';
import { Link } from 'react-router-dom';

export default function CartDrawer() {
    const { isCartOpen, closeCart } = useUIStore();
    const { items, updateQuantity, removeItem, getCartTotal } = useCartStore();

    const total = getCartTotal();
    const isEmpty = items.length === 0;

    // Lock body scroll when cart is open
    useEffect(() => {
        if (isCartOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isCartOpen]);

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-background border-l border-white/10 z-50 flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <h2 className="font-serif text-2xl tracking-widest uppercase">Your Cart</h2>
                            <button
                                onClick={closeCart}
                                className="p-2 hover:text-accent transition-colors hover:rotate-90 duration-300"
                                aria-label="Close cart"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                            {isEmpty ? (
                                <div className="flex-1 flex flex-col items-center justify-center text-muted gap-4">
                                    <ShoppingBag size={48} className="opacity-20" />
                                    <p className="tracking-widest uppercase text-sm">Your cart is empty</p>
                                    <Button variant="outline" onClick={closeCart} className="mt-4">
                                        Continue Shopping
                                    </Button>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <motion.div
                                        key={`${item.id}-${item.variant}`}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="flex gap-4 border-b border-white/5 pb-6"
                                    >
                                        <div className="w-24 h-32 bg-white/5 overflow-hidden flex-shrink-0">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <p className="text-xs text-muted uppercase tracking-widest mb-1">{item.brand}</p>
                                                        <h3 className="font-serif text-lg leading-tight">{item.name}</h3>
                                                    </div>
                                                    <button
                                                        onClick={() => removeItem(item.id, item.variant)}
                                                        className="text-muted hover:text-red-400 transition-colors p-1"
                                                    >
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                                {item.variant && (
                                                    <p className="text-sm text-muted mt-1">{item.variant}</p>
                                                )}
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                <div className="flex items-center border border-white/10 rounded-sm">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1, item.variant)}
                                                        className="px-3 py-1 hover:text-accent transition-colors"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="px-3 py-1 text-sm">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1, item.variant)}
                                                        className="px-3 py-1 hover:text-accent transition-colors"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <p className="font-medium tracking-wider">{formatPrice(item.price * item.quantity)}</p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {!isEmpty && (
                            <div className="p-6 border-t border-white/10 bg-black/50 backdrop-blur-md">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="uppercase tracking-widest text-muted">Subtotal</span>
                                    <span className="font-serif text-2xl tracking-widest">{formatPrice(total)}</span>
                                </div>
                                <p className="text-xs text-muted mb-6 tracking-wide">
                                    Taxes and shipping calculated at checkout.
                                </p>
                                <Link to="/checkout" onClick={closeCart}>
                                    <Button className="w-full py-4 text-base" size="lg">
                                        Proceed to Checkout
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
