import { motion } from 'framer-motion';

export default function About() {
    return (
        <div className="pt-24 min-h-screen">
            {/* Hero Section */}
            <div className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden w-full mb-24">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-black/60 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1548169874-53ce86f43365?auto=format&fit=crop&q=80"
                        alt="Watchmaker craft"
                        className="w-full h-full object-cover grayscale"
                    />
                </div>

                <div className="container relative z-10 mx-auto px-4 text-center">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-accent tracking-[0.3em] text-sm uppercase mb-6 font-medium"
                    >
                        Our Heritage
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="font-serif text-5xl md:text-7xl tracking-tight leading-tight"
                    >
                        A Legacy of <span className="italic font-light">Excellence.</span>
                    </motion.h1>
                </div>
            </div>

            <div className="container mx-auto px-4 md:px-8 max-w-4xl pb-24">
                <div className="prose prose-invert prose-lg max-w-none prose-p:text-muted prose-p:leading-relaxed prose-headings:font-serif prose-headings:font-normal">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-3xl md:text-4xl mb-8">The Beginning of Time.</h2>
                        <p className="mb-12 text-lg">
                            Founded in 2010, LALA Fashion began with a singular vision: to curate the world's most exceptional timepieces and eyewear for a discerning global clientele. What started as a private collection has blossomed into an international destination for luxury.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="my-16 flex justify-center">
                            <img
                                src="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80"
                                alt="Watch details"
                                className="w-full md:w-4/5 aspect-video object-cover"
                            />
                        </div>

                        <h2 className="text-3xl md:text-4xl mb-8">Uncompromising Curation.</h2>
                        <p className="mb-8 text-lg">
                            We don't merely sell products; we represent heritage, craftsmanship, and innovation. Every piece in our collection is rigorously authenticated by our team of master horologists and opticians. We partner directly with legendary maisons and independent artisans to ensure absolute provenance.
                        </p>
                        <p className="mb-12 text-lg">
                            When you acquire a piece from LALA Fashion, you are investing in a legacy. Our commitment to you extends far beyond the moment of purchase, with our concierge team ready to assist with servicing, sourcing rare pieces, and building your collection over a lifetime.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="text-center pt-12 border-t border-white/10"
                    >
                        <p className="font-serif text-2xl italic">"True luxury is not just about price, but about the unparalleled experience of owning a masterpiece."</p>
                        <p className="mt-4 text-sm tracking-widest uppercase text-accent">Naveed, Founder & CEO</p>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
