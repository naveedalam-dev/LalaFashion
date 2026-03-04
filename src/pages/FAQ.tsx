import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQs = [
    {
        category: "Orders & Shipping",
        items: [
            {
                q: "How long will it take to receive my order?",
                a: "All orders are processed within 24 hours. We offer complimentary express worldwide shipping. Delivery typically takes 2-4 business days for domestic orders and 3-7 business days for international orders. All our shipments are fully insured."
            },
            {
                q: "Do you ship internationally?",
                a: "Yes, we ship to most countries worldwide via fully insured express courier service. Please note that international clients are responsible for any import duties and taxes levied by their respective countries."
            }
        ]
    },
    {
        category: "Authenticity & Warranty",
        items: [
            {
                q: "Are all your timepieces authentic?",
                a: "Absolutely. We guarantee the absolute authenticity of every item we sell. Each piece undergoes a rigorous multi-point inspection by our master horologists. All items come with their original boxes, papers, and our certificate of authenticity."
            },
            {
                q: "What is your warranty policy?",
                a: "We offer a 2-year LALA Fashion warranty on all pre-owned timepieces, covering internal movement defects. Brand new items carry their full original manufacturer's warranty, which can be up to 5 years depending on the brand."
            }
        ]
    },
    {
        category: "Returns & Exchanges",
        items: [
            {
                q: "Can I return my purchase?",
                a: "We offer a 14-day return policy for unworn items in their original condition, with all factory stickers intact and original packaging included. Please contact your dedicated concierge to initiate a return."
            }
        ]
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<string | null>("0-0");

    const toggleAccordion = (index: string) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="pt-32 pb-24 min-h-screen">
            <div className="container mx-auto px-4 md:px-8 max-w-4xl">
                <div className="text-center mb-16">
                    <p className="text-accent tracking-[0.2em] text-sm uppercase mb-4 font-medium">Support</p>
                    <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-6">Frequently Asked Questions.</h1>
                    <p className="text-muted max-w-2xl mx-auto">
                        Find answers to common questions about our services, shipping, and policies. If you cannot find what you are looking for, please contact our concierge team.
                    </p>
                </div>

                <div className="space-y-16">
                    {FAQs.map((section, sIdx) => (
                        <div key={sIdx}>
                            <h2 className="font-serif text-2xl mb-8 border-b border-white/10 pb-4">{section.category}</h2>
                            <div className="space-y-4">
                                {section.items.map((item, iIdx) => {
                                    const id = `${sIdx}-${iIdx}`;
                                    const isOpen = openIndex === id;

                                    return (
                                        <div
                                            key={id}
                                            className="border border-white/10 bg-white/5 overflow-hidden transition-colors hover:border-white/20"
                                        >
                                            <button
                                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                                                onClick={() => toggleAccordion(id)}
                                                aria-expanded={isOpen}
                                            >
                                                <span className="font-medium">{item.q}</span>
                                                <span className="text-accent flex-shrink-0 ml-4">
                                                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                                                </span>
                                            </button>
                                            <AnimatePresence>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3 }}
                                                    >
                                                        <div className="p-6 pt-0 text-muted leading-relaxed">
                                                            {item.a}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
