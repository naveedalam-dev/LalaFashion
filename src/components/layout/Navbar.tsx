import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';
import { useCartStore } from '../../store/useCartStore';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const { openCart, toggleMobileMenu, isMobileMenuOpen, closeMobileMenu } = useUIStore();
    const cartCount = useCartStore((state) => state.getCartCount());

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <header
                className={cn(
                    'fixed top-10 left-0 right-0 z-40 transition-all duration-300',
                    isScrolled
                        ? 'bg-background/95 backdrop-blur-md border-b border-white/10 py-4 shadow-lg top-0'
                        : 'bg-transparent py-6'
                )}
            >
                <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-foreground hover:text-accent transition-colors"
                        onClick={toggleMobileMenu}
                        aria-label="Toggle mobile menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    {/* Logo */}
                    <Link
                        to="/"
                        className="font-serif text-2xl md:text-3xl tracking-widest uppercase flex-1 text-center md:flex-none md:text-left hover:text-accent transition-colors duration-300"
                        onClick={closeMobileMenu}
                    >
                        LALA <span className="text-accent font-light">Fashion</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8 justify-center flex-1">
                        <Link to="/collections/watches" className="text-sm tracking-widest uppercase hover:text-accent transition-colors relative group">
                            Watches
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all group-hover:w-full" />
                        </Link>
                        <Link to="/collections/sunglasses" className="text-sm tracking-widest uppercase hover:text-accent transition-colors relative group">
                            Sunglasses
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all group-hover:w-full" />
                        </Link>
                        <Link to="/collections/jewelry" className="text-sm tracking-widest uppercase hover:text-accent transition-colors relative group">
                            Jewelry
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all group-hover:w-full" />
                        </Link>
                        <Link to="/about" className="text-sm tracking-widest uppercase hover:text-accent transition-colors relative group">
                            Our Story
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all group-hover:w-full" />
                        </Link>
                        <Link to="/track-order" className="text-sm tracking-widest uppercase hover:text-accent transition-colors relative group">
                            Track Order
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all group-hover:w-full" />
                        </Link>
                    </nav>

                    {/* Icons */}
                    <div className="flex items-center gap-4 md:gap-6 justify-end">
                        <button className="hidden md:block text-foreground hover:text-accent transition-colors" aria-label="Search">
                            <Search size={22} />
                        </button>
                        <button
                            className="text-foreground hover:text-accent transition-colors relative flex items-center"
                            onClick={openCart}
                            aria-label="Cart"
                        >
                            <ShoppingBag size={22} className="stroke-[1.5]" />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-accent text-background text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-30 bg-background pt-32 px-6 pb-6 md:hidden overflow-y-auto"
                    >
                        <nav className="flex flex-col gap-8 text-center mt-12">
                            <Link
                                to="/collections/watches"
                                className="text-2xl font-serif tracking-widest uppercase hover:text-accent transition-colors"
                                onClick={closeMobileMenu}
                            >
                                Watches
                            </Link>
                            <Link
                                to="/collections/sunglasses"
                                className="text-2xl font-serif tracking-widest uppercase hover:text-accent transition-colors"
                                onClick={closeMobileMenu}
                            >
                                Sunglasses
                            </Link>
                            <Link
                                to="/collections/jewelry"
                                className="text-2xl font-serif tracking-widest uppercase hover:text-accent transition-colors"
                                onClick={closeMobileMenu}
                            >
                                Jewelry
                            </Link>
                            <Link
                                to="/about"
                                className="text-2xl font-serif tracking-widest uppercase hover:text-accent transition-colors"
                                onClick={closeMobileMenu}
                            >
                                Our Story
                            </Link>
                            <Link
                                to="/track-order"
                                className="text-2xl font-serif tracking-widest uppercase hover:text-accent transition-colors"
                                onClick={closeMobileMenu}
                            >
                                Track Order
                            </Link>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
