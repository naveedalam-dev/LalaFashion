import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Policy() {
    const { policyType } = useParams<{ policyType: string }>();

    const getPolicyContent = () => {
        switch (policyType) {
            case 'shipping':
                return {
                    title: 'Delivery & Advance Payment Policy',
                    content: `At LALA Fashion, we maintain a transparent and secure ordering process for all customers across Pakistan.

Advance Payment Requirement
• A non-refundable advance payment of PKR 300 is required to confirm every order.
• This amount is collected prior to dispatch as part of our order verification policy.
• The advance payment is adjusted in the total order amount.

Purpose of Advance Payment
• To ensure serious and confirmed orders.
• To reduce fake or unconfirmed bookings.
• To cover initial processing and packaging arrangements.

Remaining Payment
The remaining balance is payable upon delivery (Cash on Delivery).

Important Note
Orders are processed and dispatched only after the PKR 300 advance payment has been received and confirmed.`
                };
            case 'returns':
                return {
                    title: 'Returns & Exchanges',
                    content: `Returns are accepted within 14 days of receipt for unworn items with all original packaging, tags, and protective seals intact. A full refund will be processed upon successful inspection by our horologists. Return shipping and insurance costs are the responsibility of the client unless the item received was defective.`
                };
            case 'privacy':
                return {
                    title: 'Privacy Policy',
                    content: `LALA Fashion rigorously protects the privacy and confidentiality of our clients. We do not sell, rent, or distribute your personal data to third parties. Information collected is utilized exclusively for order fulfillment, personalized concierge services, and secure payment processing.`
                };
            case 'terms':
                return {
                    title: 'Terms of Service',
                    content: `By accessing the LALA Fashion platform, you agree to be bound by our terms. All pricing is subject to change without notice due to the fluctuating nature of luxury asset markets. We reserve the right to cancel any order if fraudulent activity is suspected.`
                };
            default:
                return {
                    title: 'Policy Not Found',
                    content: 'The requested policy document could not be located.'
                };
        }
    };

    const { title, content } = getPolicyContent();

    return (
        <div className="pt-32 pb-24 min-h-screen">
            <div className="container mx-auto px-4 md:px-8 max-w-3xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="mb-8">
                        <Link to="/" className="text-xs tracking-widest uppercase text-muted hover:text-accent transition-colors">
                            &larr; Return Home
                        </Link>
                    </div>

                    <h1 className="font-serif text-3xl md:text-5xl mb-8 border-b border-white/10 pb-8 tracking-tight">
                        {title}
                    </h1>

                    <div className="prose prose-invert prose-lg max-w-none text-muted leading-relaxed">
                        <p className="whitespace-pre-line">{content}</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
