import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { supabase } from '../lib/supabase';

export default function Contact() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        subject: 'general',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            const { error: submitError } = await supabase.from('contacts').insert([{
                first_name: formData.firstName,
                last_name: formData.lastName,
                email: formData.email,
                subject: formData.subject,
                message: formData.message
            }]);

            if (submitError) throw submitError;

            setIsSuccess(true);
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                subject: 'general',
                message: ''
            });

            // Hide success message after 5 seconds
            setTimeout(() => setIsSuccess(false), 5000);
        } catch (err: any) {
            console.error("Error submitting contact form:", err);
            setError("Failed to send your message. Please try again later.");
        } finally {
            setIsSubmitting(false);
        }
    };
    return (
        <div className="pt-32 pb-24 min-h-screen">
            <div className="container mx-auto px-4 md:px-8 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="text-accent tracking-[0.2em] text-sm uppercase mb-4 font-medium">Get in Touch</p>
                        <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-8">Concierge Service.</h1>
                        <p className="text-muted leading-relaxed mb-12 max-w-md">
                            Whether you are seeking a specific timepiece, require assistance with an existing order, or wish to schedule a private viewing, our dedicated concierge team is at your absolute disposal.
                        </p>

                        <div className="space-y-8">
                            <div>
                                <h3 className="font-serif text-xl mb-2">Boutique Inquiries</h3>
                                <p className="text-muted">concierge@lalafashion.com</p>
                                <p className="text-muted">+1 (800) 555-0199</p>
                            </div>

                            <div>
                                <h3 className="font-serif text-xl mb-2">Flagship Location</h3>
                                <p className="text-muted">150 Fifth Avenue<br />New York, NY 10011<br />United States</p>
                            </div>

                            <div>
                                <h3 className="font-serif text-xl mb-2">Hours of Operation</h3>
                                <p className="text-muted">Monday - Saturday: 10AM - 7PM<br />Sunday: 12PM - 5PM<br />(By Appointment Only)</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white/5 border border-white/10 p-8 md:p-12 relative"
                    >
                        {isSuccess && (
                            <div className="absolute top-0 left-0 w-full bg-accent text-white py-3 px-4 text-center text-sm font-medium animate-fade-in z-10">
                                Thank you. Your message has been sent to our concierge team.
                            </div>
                        )}
                        <h2 className="font-serif text-2xl mb-8">Send a Message</h2>
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="firstName" className="text-xs uppercase tracking-widest text-muted">First Name</label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        required
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="lastName" className="text-xs uppercase tracking-widest text-muted">Last Name</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        required
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-xs uppercase tracking-widest text-muted">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-xs uppercase tracking-widest text-muted">Subject</label>
                                <select
                                    id="subject"
                                    value={formData.subject}
                                    onChange={handleInputChange}
                                    className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors [&>option]:bg-background"
                                >
                                    <option value="general">General Inquiry</option>
                                    <option value="sourcing">Watch Sourcing</option>
                                    <option value="appointment">Schedule Appointment</option>
                                    <option value="support">After-Sales Support</option>
                                </select>
                            </div>

                            <div className="space-y-2 pt-2">
                                <label htmlFor="message" className="text-xs uppercase tracking-widest text-muted">Message</label>
                                <textarea
                                    id="message"
                                    required
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows={4}
                                    className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors resize-none"
                                ></textarea>
                            </div>

                            {error && (
                                <p className="text-red-400 text-xs mt-2 animate-fade-in">{error}</p>
                            )}

                            <Button type="submit" disabled={isSubmitting} className="w-full py-4 mt-8">
                                {isSubmitting ? 'Sending...' : 'Submit Inquiry'}
                            </Button>
                        </form>
                    </motion.div>

                </div>
            </div>
        </div>
    );
}
