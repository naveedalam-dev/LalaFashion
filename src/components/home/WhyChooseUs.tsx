import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Clock, Gem } from 'lucide-react';

const features = [
    {
        icon: <Gem size={32} className="stroke-[1.5]" />,
        title: "100% Authentic",
        description: "Every piece is carefully verified by our team of expert horologists and opticians."
    },
    {
        icon: <ShieldCheck size={32} className="stroke-[1.5]" />,
        title: "Global Warranty",
        description: "Up to 5 years of international warranty coverage on all luxury timepieces."
    },
    {
        icon: <Truck size={32} className="stroke-[1.5]" />,
        title: "Insured Shipping",
        description: "Complimentary worldwide express shipping, fully insured to your doorstep."
    },
    {
        icon: <Clock size={32} className="stroke-[1.5]" />,
        title: "Concierge Service",
        description: "Dedicated account managers available 24/7 to assist with your collection."
    }
];

export default function WhyChooseUs() {
    return (
        <section className="py-24 bg-white/5 border-y border-white/5">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="text-center group"
                        >
                            <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-background border border-white/10 text-accent group-hover:bg-accent group-hover:text-background transition-colors duration-500">
                                {feature.icon}
                            </div>
                            <h3 className="font-serif text-xl mb-4">{feature.title}</h3>
                            <p className="text-muted text-sm leading-relaxed max-w-xs mx-auto">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
