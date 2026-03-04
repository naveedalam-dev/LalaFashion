import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useUIStore } from '../../store/useUIStore';
import type { Product } from '../../data/mockData';
import { Button } from '../ui/Button';
import { formatPrice } from '../../lib/currency';

interface ProductGridProps {
    title: string;
    subtitle?: string;
    products: Product[];
    linkTo?: string;
    linkText?: string;
}

export default function ProductGrid({ title, subtitle, products, linkTo, linkText }: ProductGridProps) {
    const { addItem } = useCartStore();
    const { openCart } = useUIStore();

    const handleAddToCart = (product: Product, e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigating to product detail
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            handle: product.handle,
            image: product.images[0],
            quantity: 1,
            brand: product.brand,
        });
        openCart();
    };

    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center mb-16">
                    {subtitle && (
                        <p className="text-accent tracking-[0.2em] text-xs uppercase mb-4 font-medium">
                            {subtitle}
                        </p>
                    )}
                    <h2 className="font-serif text-4xl md:text-5xl tracking-tight mb-8">
                        {title}
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="group cursor-pointer relative"
                        >
                            <Link to={`/product/${product.handle}`} className="block">
                                <div className="relative aspect-[3/4] overflow-hidden bg-white/5 mb-6">
                                    {/* Badges */}
                                    <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                                        {product.isNew && (
                                            <span className="bg-accent text-background text-[10px] uppercase tracking-widest px-3 py-1 font-bold">
                                                New
                                            </span>
                                        )}
                                        {product.compareAtPrice && product.compareAtPrice > product.price && (
                                            <span className="bg-[#cc0000] text-white text-[10px] uppercase tracking-widest px-3 py-1 font-bold shadow-sm">
                                                Sale
                                            </span>
                                        )}
                                        {!product.inStock && (
                                            <span className="bg-white/10 backdrop-blur-md text-white text-[10px] uppercase tracking-widest px-3 py-1 border border-white/20">
                                                Sold Out
                                            </span>
                                        )}
                                    </div>

                                    {/* Images */}
                                    <img
                                        src={product.images[0]}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-opacity duration-700 ease-in-out group-hover:opacity-0"
                                    />
                                    {product.images[1] && (
                                        <img
                                            src={product.images[1]}
                                            alt={`${product.name} alternate`}
                                            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100"
                                        />
                                    )}

                                    {/* Quick Add Button */}
                                    {product.inStock && (
                                        <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 z-20">
                                            <Button
                                                className="w-full bg-background/80 backdrop-blur-md border border-white/10 hover:bg-accent text-foreground hover:text-background"
                                                onClick={(e) => handleAddToCart(product, e)}
                                                size="sm"
                                            >
                                                <ShoppingBag size={16} className="mr-2" /> Quick Add
                                            </Button>
                                        </div>
                                    )}
                                </div>

                                {/* Product Info */}
                                <div className="text-center group-hover:-translate-y-1 transition-transform duration-300">
                                    <p className="text-xs text-muted uppercase tracking-widest mb-2">{product.brand}</p>
                                    <h3 className="font-serif text-lg leading-tight mb-2 group-hover:text-accent transition-colors">
                                        {product.name}
                                    </h3>
                                    <div className="tracking-wider text-sm flex gap-2 justify-center items-center">
                                        {product.compareAtPrice && product.compareAtPrice > product.price && (
                                            <span className="text-muted line-through text-xs">{formatPrice(product.compareAtPrice)}</span>
                                        )}
                                        <span className={product.compareAtPrice && product.compareAtPrice > product.price ? "text-[#cc0000] font-medium" : ""}>
                                            {formatPrice(product.price)}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {linkTo && linkText && (
                    <div className="mt-16 text-center">
                        <Link to={linkTo}>
                            <Button variant="outline" size="lg">
                                {linkText}
                            </Button>
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
