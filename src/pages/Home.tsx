import Hero from '../components/home/Hero';
import ProductGrid from '../components/home/ProductGrid';
import WhyChooseUs from '../components/home/WhyChooseUs';
import { useProductStore } from '../store/useProductStore';

export default function Home() {
    const { getAllProducts } = useProductStore();
    const allProducts = getAllProducts();

    const bestSellers = allProducts.filter(p => p.isBestSeller).slice(0, 4);
    const newArrivals = allProducts.filter(p => p.isNew).slice(0, 4);

    return (
        <div className="w-full">
            <Hero />

            <ProductGrid
                title="Best Sellers"
                subtitle="Most Wanted"
                products={bestSellers}
                linkTo="/collections/bestsellers"
                linkText="View All Best Sellers"
            />

            <WhyChooseUs />

            <ProductGrid
                title="New Arrivals"
                subtitle="Just Landed"
                products={newArrivals}
                linkTo="/collections/new"
                linkText="View New Collection"
            />

            {/* Instagram Placeholder */}
            <section className="py-24">
                <div className="container mx-auto px-4 md:px-8 text-center">
                    <p className="text-accent tracking-[0.2em] text-xs uppercase mb-4 font-medium">Follow Us</p>
                    <h2 className="font-serif text-4xl mb-12">@lalafashion</h2>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="aspect-square bg-white/5 relative group cursor-pointer overflow-hidden">
                                <img
                                    src={`https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=400&q=80&sig=${i}`}
                                    alt="Instagram post"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <p className="font-serif text-xl">View on Instagram</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
