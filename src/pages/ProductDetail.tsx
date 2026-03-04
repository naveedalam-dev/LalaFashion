import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Truck, RotateCcw, ChevronRight } from 'lucide-react';
import { useProductStore } from '../store/useProductStore';
import { useCartStore } from '../store/useCartStore';
import { useUIStore } from '../store/useUIStore';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import { formatPrice } from '../lib/currency';

export default function ProductDetail() {
    const { handle } = useParams<{ handle: string }>();
    const navigate = useNavigate();

    const { getProductByHandle } = useProductStore();
    const product = handle ? getProductByHandle(handle) : undefined;

    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [quantity, setQuantity] = useState(1);

    const { addItem } = useCartStore();
    const { openCart } = useUIStore();

    useEffect(() => {
        // Reset state when product changes
        setActiveImageIndex(0);
        setQuantity(1);
        setIsZoomed(false);
    }, [handle]);

    if (!product) {
        return (
            <div className="min-h-screen pt-32 pb-24 text-center">
                <h1 className="font-serif text-3xl mb-4">Product Not Found</h1>
                <p className="text-muted mb-8">The product you are looking for does not exist or has been removed.</p>
                <Button onClick={() => navigate('/')}>Return to Shop</Button>
            </div>
        );
    }

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isZoomed) return;
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;
        setMousePosition({ x, y });
    };

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            handle: product.handle,
            image: product.images[0],
            quantity,
            brand: product.brand,
        });
        openCart();
    };

    return (
        <div className="pt-24 pb-24 min-h-screen">
            {/* Breadcrumbs */}
            <div className="container mx-auto px-4 md:px-8 mb-8">
                <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted">
                    <Link to="/" className="hover:text-accent transition-colors">Home</Link>
                    <ChevronRight size={12} />
                    <Link to={`/collections/${product.category}`} className="hover:text-accent transition-colors">
                        {product.category}
                    </Link>
                    <ChevronRight size={12} />
                    <span className="text-foreground">{product.name}</span>
                </nav>
            </div>

            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

                    {/* Image Gallery */}
                    <div className="flex flex-col-reverse md:flex-row gap-4 lg:sticky lg:top-32 lg:h-[calc(100vh-160px)]">
                        {/* Thumbnails */}
                        <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto w-full md:w-24 flex-shrink-0 hide-scrollbar">
                            {product.images.map((image, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImageIndex(idx)}
                                    className={cn(
                                        "relative aspect-square w-20 md:w-full flex-shrink-0 overflow-hidden border transition-all duration-300",
                                        activeImageIndex === idx ? "border-accent" : "border-white/10 hover:border-white/30"
                                    )}
                                >
                                    <img src={image} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>

                        {/* Main Image */}
                        <div
                            className="relative w-full aspect-[4/5] md:aspect-auto md:flex-grow overflow-hidden bg-white/5 cursor-zoom-in"
                            onMouseEnter={() => setIsZoomed(true)}
                            onMouseLeave={() => setIsZoomed(false)}
                            onMouseMove={handleMouseMove}
                        >
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={activeImageIndex}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    src={product.images[activeImageIndex]}
                                    alt={product.name}
                                    className={cn(
                                        "w-full h-full object-cover transition-transform duration-200",
                                        isZoomed ? "scale-150" : "scale-100"
                                    )}
                                    style={isZoomed ? {
                                        transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`
                                    } : undefined}
                                />
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col pt-4">
                        <p className="text-accent uppercase tracking-[0.2em] text-sm mb-4 font-medium">{product.brand}</p>
                        <h1 className="font-serif text-3xl md:text-5xl leading-tight mb-4 flex items-center gap-4">
                            {product.name}
                            {product.compareAtPrice && product.compareAtPrice > product.price && (
                                <span className="bg-[#cc0000] text-white text-xs uppercase tracking-widest px-3 py-1 font-bold shadow-sm rounded-sm font-sans">
                                    Sale
                                </span>
                            )}
                        </h1>
                        <div className="flex items-end gap-3 mb-8">
                            <p className={cn("text-2xl tracking-wider", product.compareAtPrice && product.compareAtPrice > product.price ? "text-[#cc0000] font-medium" : "")}>
                                {formatPrice(product.price)}
                            </p>
                            {product.compareAtPrice && product.compareAtPrice > product.price && (
                                <p className="text-xl text-muted line-through pb-0.5">
                                    {formatPrice(product.compareAtPrice)}
                                </p>
                            )}
                        </div>

                        <div className="prose prose-invert max-w-none mb-10 text-muted leading-relaxed">
                            <p>{product.description}</p>
                        </div>

                        {/* Features List */}
                        <div className="mb-10">
                            <h3 className="text-sm uppercase tracking-widest border-b border-white/10 pb-4 mb-4">Specifications</h3>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {product.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-2 text-sm text-muted">
                                        <span className="w-1.5 h-1.5 bg-accent rounded-full inline-block" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="border-t border-white/10 pt-8 mt-auto mb-8">
                            {!product.inStock ? (
                                <Button className="w-full py-5 text-base" disabled variant="secondary">
                                    Sold Out
                                </Button>
                            ) : (
                                <div className="flex gap-4">
                                    {/* Quantity Selector */}
                                    <div className="flex items-center border border-white/20 w-32">
                                        <button
                                            className="flex-1 py-4 hover:text-accent transition-colors"
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        >
                                            -
                                        </button>
                                        <span className="flex-1 text-center font-medium">{quantity}</span>
                                        <button
                                            className="flex-1 py-4 hover:text-accent transition-colors"
                                            onClick={() => setQuantity(quantity + 1)}
                                        >
                                            +
                                        </button>
                                    </div>

                                    {/* Add to Cart */}
                                    <Button
                                        className="flex-1 py-4 text-base tracking-widest"
                                        onClick={handleAddToCart}
                                    >
                                        Add to Cart • {formatPrice(product.price * quantity)}
                                    </Button>
                                </div>
                            )}
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10">
                            <div className="flex flex-col items-center text-center gap-3">
                                <Truck className="text-accent" size={24} />
                                <span className="text-xs uppercase tracking-widest text-muted">Free Shipping</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-3">
                                <ShieldCheck className="text-accent" size={24} />
                                <span className="text-xs uppercase tracking-widest text-muted">5-Year Warranty</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-3">
                                <RotateCcw className="text-accent" size={24} />
                                <span className="text-xs uppercase tracking-widest text-muted">30-Day Returns</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
