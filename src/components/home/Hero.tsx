import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export default function Hero() {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden w-full">
            {/* Background Image / Video overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/50 z-10" /> {/* Dark overlay for contrast */}
                <img
                    src="https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80"
                    alt="Luxury Watch Collection"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="container relative z-10 mx-auto px-4 text-center">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-accent tracking-[0.3em] text-xs md:text-sm uppercase mb-6 font-medium"
                >
                    The Art of Horology
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight leading-tight mb-8"
                >
                    Defined by <span className="italic font-light">Time.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="text-white/80 max-w-lg mx-auto mb-10 text-sm md:text-base leading-relaxed hidden md:block"
                >
                    Discover our curated collection of extraordinary timepieces and designer eyewear, where unparalleled craftsmanship meets enduring elegance.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                >
                    <Link to="/collections/watches">
                        <Button size="lg" className="w-full sm:w-auto">Shop Watches</Button>
                    </Link>
                    <Link to="/collections/sunglasses">
                        <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white hover:border-accent hover:text-accent">
                            Shop Sunglasses
                        </Button>
                    </Link>
                    <Link to="/collections/jewelry">
                        <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white hover:border-accent hover:text-accent">
                            Shop Jewelry
                        </Button>
                    </Link>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-widest text-white/50">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent"
                />
            </motion.div>
        </section>
    );
}
