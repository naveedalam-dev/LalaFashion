import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-background border-t border-white/10 pt-16 pb-8 mt-auto">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="font-serif text-3xl tracking-widest uppercase inline-block mb-6 hover:text-accent transition-colors">
                            LALA <span className="text-accent font-light">Fashion</span>
                        </Link>
                        <p className="text-muted text-sm leading-relaxed max-w-sm">
                            Defined by time. We curate the world’s most prestigious luxury watches, jewelry, and sunglasses.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-serif text-lg tracking-widest uppercase mb-6">Shop</h4>
                        <ul className="space-y-4 text-sm text-muted">
                            <li><Link to="/collections/watches" className="hover:text-accent transition-colors">Luxury Watches</Link></li>
                            <li><Link to="/collections/sunglasses" className="hover:text-accent transition-colors">Designer Sunglasses</Link></li>
                            <li><Link to="/collections/jewelry" className="hover:text-accent transition-colors">Fine Jewelry</Link></li>
                            <li><Link to="/collections/new" className="hover:text-accent transition-colors">New Arrivals</Link></li>
                            <li><Link to="/collections/bestsellers" className="hover:text-accent transition-colors">Best Sellers</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif text-lg tracking-widest uppercase mb-6">Support</h4>
                        <ul className="space-y-4 text-sm text-muted">
                            <li><Link to="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
                            <li><Link to="/faq" className="hover:text-accent transition-colors">FAQ</Link></li>
                            <li><Link to="/shipping" className="hover:text-accent transition-colors">Shipping Policy</Link></li>
                            <li><Link to="/returns" className="hover:text-accent transition-colors">Returns & Exchanges</Link></li>
                            <li><Link to="/admin" className="hover:text-accent transition-colors">Admin Panel</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif text-lg tracking-widest uppercase mb-6">Newsletter</h4>
                        <p className="text-muted text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                        <form className="flex" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="bg-transparent border border-white/20 px-4 py-2 w-full focus:outline-none focus:border-accent text-sm"
                            />
                            <button
                                type="submit"
                                className="bg-accent text-background px-4 py-2 text-sm font-medium tracking-wider uppercase hover:bg-accent-light transition-colors"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-muted">
                    <p>&copy; {new Date().getFullYear()} LALA Fashion. All rights reserved.</p>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
                        <Link to="/terms" className="hover:text-accent transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
