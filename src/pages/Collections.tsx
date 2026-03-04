import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, ChevronDown, ShoppingBag } from 'lucide-react';
import type { Product } from '../data/mockData';
import { useProductStore } from '../store/useProductStore';
import { useCartStore } from '../store/useCartStore';
import { useUIStore } from '../store/useUIStore';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import { formatPrice } from '../lib/currency';

export default function Collections() {
    const { collectionId } = useParams<{ collectionId: string }>();
    const { getAllProducts } = useProductStore();
    const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
    const [activeBrand, setActiveBrand] = useState<string | null>(null);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const { addItem } = useCartStore();
    const { openCart } = useUIStore();

    const title = collectionId === 'watches' ? 'Luxury Watches'
        : collectionId === 'sunglasses' ? 'Designer Sunglasses'
            : collectionId === 'jewelry' ? 'Fine Jewelry'
                : collectionId === 'new' ? 'New Arrivals'
                    : collectionId === 'bestsellers' ? 'Best Sellers'
                        : 'All Collection';

    // Filter and sort products
    const products = useMemo(() => {
        let filtered = getAllProducts();

        if (collectionId === 'watches' || collectionId === 'sunglasses' || collectionId === 'jewelry') {
            filtered = filtered.filter(p => p.category === collectionId);
        } else if (collectionId === 'new') {
            filtered = filtered.filter(p => p.isNew);
        } else if (collectionId === 'bestsellers') {
            filtered = filtered.filter(p => p.isBestSeller);
        }

        if (activeBrand) {
            filtered = filtered.filter(p => p.brand === activeBrand);
        }

        switch (sortBy) {
            case 'price-asc':
                return filtered.sort((a, b) => a.price - b.price);
            case 'price-desc':
                return filtered.sort((a, b) => b.price - a.price);
            default:
                return filtered; // featured/default order
        }
    }, [collectionId, activeBrand, sortBy]);

    // Extract unique brands for the current category
    const brands = useMemo(() => {
        let baseProducts = getAllProducts();
        if (collectionId === 'watches' || collectionId === 'sunglasses' || collectionId === 'jewelry') {
            baseProducts = baseProducts.filter(p => p.category === collectionId);
        }
        return Array.from(new Set(baseProducts.map(p => p.brand))).sort();
    }, [collectionId, getAllProducts]);

    const handleAddToCart = (product: Product, e: React.MouseEvent) => {
        e.preventDefault();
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
        <div className="pt-24 pb-24 min-h-screen">
            {/* Collection Header */}
            <div className="bg-white/5 py-16 mb-12 border-y border-white/5">
                <div className="container mx-auto px-4 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-serif text-4xl md:text-5xl tracking-tight mb-4"
                    >
                        {title}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-muted text-sm max-w-2xl mx-auto"
                    >
                        Explore our curated selection of premium {collectionId || 'items'}, designed for those who appreciate the finer things in life.
                    </motion.p>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8">
                {/* Toolbar */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-4 border-b border-white/10">
                    <div className="flex items-center gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
                        <button
                            className="flex items-center gap-2 text-sm uppercase tracking-widest hover:text-accent transition-colors md:hidden"
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                        >
                            <Filter size={16} /> Filters
                        </button>
                        <div className={cn("flex gap-2 md:gap-4 transition-all duration-300", isFilterOpen ? "flex" : "hidden md:flex")}>
                            <button
                                onClick={() => setActiveBrand(null)}
                                className={cn(
                                    "px-4 py-2 text-xs uppercase tracking-widest border transition-colors whitespace-nowrap",
                                    activeBrand === null ? "bg-accent border-accent text-background" : "border-white/20 text-muted hover:border-accent hover:text-accent"
                                )}
                            >
                                All Brands
                            </button>
                            {brands.map(brand => (
                                <button
                                    key={brand}
                                    onClick={() => setActiveBrand(brand)}
                                    className={cn(
                                        "px-4 py-2 text-xs uppercase tracking-widest border transition-colors whitespace-nowrap",
                                        activeBrand === brand ? "bg-accent border-accent text-background" : "border-white/20 text-muted hover:border-accent hover:text-accent"
                                    )}
                                >
                                    {brand}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center gap-2 ml-auto">
                        <span className="text-xs text-muted uppercase tracking-widest">Sort by:</span>
                        <div className="relative group">
                            <button className="flex items-center gap-2 text-xs uppercase tracking-widest px-3 py-2 border border-white/20 hover:border-accent transition-colors">
                                {sortBy === 'featured' ? 'Featured' : sortBy === 'price-asc' ? 'Price: Low to High' : 'Price: High to Low'}
                                <ChevronDown size={14} />
                            </button>
                            <div className="absolute right-0 top-full mt-1 w-48 bg-background border border-white/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                                <button
                                    className="w-full text-left px-4 py-3 text-xs uppercase tracking-widest hover:bg-white/5 transition-colors"
                                    onClick={() => setSortBy('featured')}
                                >
                                    Featured
                                </button>
                                <button
                                    className="w-full text-left px-4 py-3 text-xs uppercase tracking-widest hover:bg-white/5 transition-colors"
                                    onClick={() => setSortBy('price-asc')}
                                >
                                    Price: Low to High
                                </button>
                                <button
                                    className="w-full text-left px-4 py-3 text-xs uppercase tracking-widest hover:bg-white/5 transition-colors"
                                    onClick={() => setSortBy('price-desc')}
                                >
                                    Price: High to Low
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Grid */}
                {products.length === 0 ? (
                    <div className="text-center py-24">
                        <h3 className="font-serif text-2xl mb-4">No products found</h3>
                        <p className="text-muted">Try adjusting your filters to see more results.</p>
                        <Button variant="outline" className="mt-8" onClick={() => { setActiveBrand(null); setSortBy('featured'); }}>Clear Filters</Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
                        {products.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.05 }}
                                className="group cursor-pointer"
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

                                        {/* Quick Add Form/Button */}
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
                                        <p className="tracking-wider text-sm">{formatPrice(product.price)}</p>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
