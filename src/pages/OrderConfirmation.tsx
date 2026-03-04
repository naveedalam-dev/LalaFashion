import { Link, useLocation } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { CheckCircle, Truck } from 'lucide-react';

export default function OrderConfirmation() {
    const location = useLocation();
    const orderId = location.state?.orderId;

    return (
        <div className="min-h-screen pt-32 pb-24 bg-background flex items-center justify-center">
            <div className="container mx-auto px-4 max-w-2xl text-center space-y-8">
                <div className="flex justify-center mb-8">
                    <CheckCircle className="text-accent w-24 h-24" />
                </div>

                <h1 className="font-serif text-4xl md:text-5xl tracking-tight mb-4">
                    Thank You For Your Order
                </h1>

                {orderId && (
                    <div className="bg-white/5 border border-white/10 p-6 rounded-sm mb-6 inline-block w-full max-w-md">
                        <p className="text-xs uppercase tracking-widest text-muted mb-2">Order Reference Number</p>
                        <p className="font-serif text-2xl md:text-3xl text-accent break-all">{orderId}</p>
                        <p className="text-xs text-muted mt-2">Please save this number for tracking.</p>
                    </div>
                )}

                <p className="text-muted text-lg leading-relaxed max-w-xl mx-auto">
                    Your luxury items are being carefully procured and prepared for shipment. You will receive an email confirmation shortly.
                </p>

                <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link to="/track-order" className="w-full sm:w-auto">
                        <Button size="lg" className="w-full flex items-center gap-2">
                            <Truck size={18} />
                            Track Your Order
                        </Button>
                    </Link>
                    <Link to="/" className="w-full sm:w-auto">
                        <Button size="lg" className="w-full sm:w-auto bg-transparent border border-white/20 text-white hover:bg-white/10">Return to Home</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
