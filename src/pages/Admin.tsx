import React, { useState, useEffect } from 'react';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Upload, LogOut, Image as ImageIcon, ShoppingCart, Home, Tag, Users, MousePointerClick, Percent, Image as ContentIcon, Globe, BarChart2, Store, FileText, ShoppingBag, XSquare, ChevronDown, Search, SlidersHorizontal, ArrowUpDown, Plus, Download, Package, UserSquare2, MoreHorizontal, Megaphone, GitPullRequest, Zap as AutomateIcon, Menu, X, TrendingUp, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from '../components/ui/Button';
import { useOrderStore } from '../store/useOrderStore';
import { useAuthStore } from '../store/useAuthStore';
import { useProductStore } from '../store/useProductStore';
import { formatPrice } from '../lib/currency';
import { supabase } from '../lib/supabase';

function AdminSidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout } = useAuthStore();
    const [expandedGroup, setExpandedGroup] = useState<string | null>(
        location.pathname.startsWith('/admin/marketing') ? 'marketing' : null
    );

    // Keep accordion aligned with path changes
    React.useEffect(() => {
        if (location.pathname.startsWith('/admin/marketing') && expandedGroup !== 'marketing') {
            setExpandedGroup('marketing');
        } else if (!location.pathname.startsWith('/admin/marketing') && expandedGroup === 'marketing') {
            setExpandedGroup(null);
        }
    }, [location.pathname]);

    const topLinks = [
        { to: '/admin/dashboard', icon: <Home size={20} />, label: 'Home' },
        { to: '/admin/orders', icon: <ShoppingCart size={20} />, label: 'Orders' },
        { to: '/admin/products', icon: <Tag size={20} />, label: 'Products' },
        { to: '/admin/customers', icon: <Users size={20} />, label: 'Customers' },
    ];

    const groups = [
        {
            id: 'marketing',
            to: '/admin/marketing',
            icon: <MousePointerClick size={20} />,
            label: 'Marketing',
            children: [
                { to: '/admin/marketing/campaigns', label: 'Campaigns' },
                { to: '/admin/marketing/attribution', label: 'Attribution' },
                { to: '/admin/marketing/automations', label: 'Automations' },
            ],
        },
    ];

    const bottomLinks = [
        { to: '/admin/messages', icon: <MessageSquare size={20} />, label: 'Messages' },
        { to: '/admin/discounts', icon: <Percent size={20} />, label: 'Discounts' },
        { to: '/admin/content', icon: <ContentIcon size={20} />, label: 'Content' },
        { to: '/admin/markets', icon: <Globe size={20} />, label: 'Markets' },
        { to: '/admin/analytics', icon: <BarChart2 size={20} />, label: 'Analytics' },
    ];

    const linkClass = (to: string, exact = false) => cn(
        'flex items-center gap-3 px-4 py-2 rounded-md transition-colors text-sm font-medium tracking-wide',
        (exact ? location.pathname === to : (to !== '/admin/dashboard' && location.pathname.startsWith(to))) || location.pathname === to
            ? 'bg-accent/20 text-accent font-semibold'
            : 'text-muted hover:bg-white/5 hover:text-foreground'
    );

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={onClose}
                />
            )}
            <aside className={cn(
                "w-64 bg-[#111] md:bg-white/5 border-r border-white/10 flex-col h-[calc(100vh-64px)] overflow-y-auto fixed md:relative z-50 transition-transform duration-300 md:translate-x-0 flex",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <nav className="flex-1 py-6 px-4 space-y-1">
                    <div className="flex md:hidden justify-end mb-4">
                        <button onClick={onClose} className="p-2 text-muted hover:text-white transition-colors">
                            <X size={20} />
                        </button>
                    </div>
                    {topLinks.map(link => (
                        <Link key={link.to} to={link.to} className={linkClass(link.to)}>
                            {link.icon}
                            {link.label}
                        </Link>
                    ))}

                    {/* Expandable groups */}
                    {groups.map(group => {
                        const isGroupActive = location.pathname.startsWith(group.to);
                        const isExpanded = expandedGroup === group.id;

                        return (
                            <div key={group.id}>
                                <button
                                    onClick={() => {
                                        if (isExpanded) {
                                            setExpandedGroup(null);
                                        } else {
                                            setExpandedGroup(group.id);
                                            // Auto-navigate to group default page if opening a new group
                                            if (!location.pathname.startsWith(group.to)) {
                                                navigate(group.to);
                                            }
                                        }
                                    }}
                                    className={cn(
                                        'w-full flex items-center gap-3 px-4 py-2 rounded-md transition-colors text-sm font-medium tracking-wide',
                                        isGroupActive
                                            ? 'bg-accent/20 text-accent font-semibold'
                                            : 'text-muted hover:bg-white/5 hover:text-foreground'
                                    )}
                                >
                                    {group.icon}
                                    <span className="flex-1 text-left">{group.label}</span>
                                    <ChevronDown
                                        size={14}
                                        className={cn('transition-transform duration-200', isExpanded ? 'rotate-180' : '')}
                                    />
                                </button>

                                {isExpanded && (
                                    <div className="ml-9 mt-1 space-y-1">
                                        {group.children.map(child => (
                                            <Link
                                                key={child.to}
                                                to={child.to}
                                                className={cn(
                                                    'block px-4 py-1.5 rounded-md text-sm transition-colors',
                                                    location.pathname === child.to || location.pathname.startsWith(child.to)
                                                        ? 'text-accent font-semibold'
                                                        : 'text-muted hover:text-foreground'
                                                )}
                                            >
                                                {child.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        );
                    })}

                    {bottomLinks.map(link => (
                        <Link key={link.to} to={link.to} className={linkClass(link.to)}>
                            {link.icon}
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="px-4 py-2">
                    <span className="text-xs font-semibold text-muted uppercase tracking-wider block mb-2 px-4">Sales channels</span>
                    <Link
                        to="/"
                        className="flex items-center gap-3 px-4 py-2 rounded-sm transition-colors text-sm font-medium tracking-wide text-muted hover:bg-white/5 hover:text-foreground"
                    >
                        <Store size={20} />
                        Online Store
                    </Link>
                </div>
                <div className="p-4 border-t border-white/10 mt-2">
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 px-4 py-3 text-muted w-full text-left hover:text-red-400 transition-colors text-sm font-medium tracking-wide"
                    >
                        <LogOut size={20} />
                        Exit Admin
                    </button>
                </div>
            </aside>
        </>
    );
}

function ProductsListView() {
    const { getAllProducts } = useProductStore();
    const navigate = useNavigate();
    const allProducts = getAllProducts();
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [activeTab, setActiveTab] = useState<'all' | 'active' | 'draft' | 'archived'>('all');
    const [searchTerm, setSearchTerm] = useState('');

    const tabs = [
        { key: 'all', label: 'All' },
        { key: 'active', label: 'Active' },
        { key: 'draft', label: 'Draft' },
        { key: 'archived', label: 'Archived' },
    ] as const;

    const filteredProducts = allProducts.filter(p =>
        searchTerm === '' ||
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleSelectAll = () => {
        if (selectedIds.length === filteredProducts.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(filteredProducts.map(p => p.id));
        }
    };

    const toggleSelect = (id: string) => {
        setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    return (
        <div className="flex-1 bg-[#F4F6F8] text-[#202223] flex flex-col min-h-full font-sans">
            {/* Header */}
            <div className="px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Tag size={22} className="text-gray-600" />
                    <h1 className="text-xl font-bold">Products</h1>
                </div>
                <div className="flex items-center gap-2">
                    <button className="bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm flex items-center gap-2 transition-colors">
                        <Download size={14} /> Export
                    </button>
                    <button className="bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm flex items-center gap-2 transition-colors">
                        <Upload size={14} /> Import
                    </button>
                    <button className="bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm flex items-center gap-2 transition-colors">
                        More actions <ChevronDown size={14} />
                    </button>
                    <button
                        onClick={() => navigate('/admin/products/new')}
                        className="bg-[#303030] hover:bg-[#1a1a1a] text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-1.5"
                    >
                        <Plus size={16} /> Add product
                    </button>
                </div>
            </div>

            {/* Table Card */}
            <div className="px-8 pb-8">
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                    {/* Tab bar */}
                    <div className="flex items-center gap-1 px-4 pt-3 border-b border-gray-200">
                        {tabs.map(tab => (
                            <button
                                key={tab.key}
                                onClick={() => setActiveTab(tab.key)}
                                className={cn(
                                    'px-3 py-2 text-sm font-medium rounded-t-md transition-colors border-b-2 -mb-[1px]',
                                    activeTab === tab.key
                                        ? 'border-[#1F2124] text-[#1F2124]'
                                        : 'border-transparent text-[#6D7175] hover:text-[#202223]'
                                )}
                            >
                                {tab.label}
                            </button>
                        ))}
                        <button className="text-gray-400 hover:text-gray-600 px-1 py-2 ml-1">
                            <Plus size={16} />
                        </button>

                        {/* Right side icons */}
                        <div className="ml-auto flex items-center gap-2 pb-1">
                            <div className="relative">
                                <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search products…"
                                    value={searchTerm}
                                    onChange={e => setSearchTerm(e.target.value)}
                                    className="pl-8 pr-3 py-1.5 text-sm border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/40 w-48 transition-all"
                                />
                            </div>
                            <button className="p-1.5 rounded-md border border-gray-300 bg-white hover:bg-gray-50">
                                <SlidersHorizontal size={14} className="text-gray-500" />
                            </button>
                            <button className="p-1.5 rounded-md border border-gray-300 bg-white hover:bg-gray-50">
                                <ArrowUpDown size={14} className="text-gray-500" />
                            </button>
                        </div>
                    </div>

                    {/* Table */}
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-gray-100 text-[#6D7175] text-xs uppercase tracking-wider">
                                <th className="w-10 px-4 py-3 text-left">
                                    <input
                                        type="checkbox"
                                        checked={selectedIds.length === filteredProducts.length && filteredProducts.length > 0}
                                        onChange={toggleSelectAll}
                                        className="rounded border-gray-300"
                                    />
                                </th>
                                <th className="px-4 py-3 text-left font-semibold">Product</th>
                                <th className="px-4 py-3 text-left font-semibold">Status</th>
                                <th className="px-4 py-3 text-left font-semibold">Inventory</th>
                                <th className="px-4 py-3 text-left font-semibold">Category</th>
                                <th className="px-4 py-3 text-left font-semibold">Channels</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredProducts.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center py-16 text-gray-400">
                                        <div className="flex flex-col items-center gap-3">
                                            <Package size={40} className="text-gray-300" />
                                            <p className="font-medium">No products found</p>
                                            {searchTerm && <p className="text-xs">Try a different search term or clear the search.</p>}
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredProducts.map((product) => (
                                    <tr
                                        key={product.id}
                                        className={cn(
                                            'hover:bg-gray-50 transition-colors cursor-pointer group',
                                            selectedIds.includes(product.id) && 'bg-blue-50'
                                        )}
                                        onClick={() => navigate(`/product/${product.handle}`)}
                                    >
                                        <td className="px-4 py-3" onClick={e => { e.stopPropagation(); toggleSelect(product.id); }}>
                                            <input
                                                type="checkbox"
                                                checked={selectedIds.includes(product.id)}
                                                onChange={() => { }}
                                                className="rounded border-gray-300"
                                            />
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-3">
                                                {product.images[0] ? (
                                                    <img
                                                        src={product.images[0]}
                                                        alt={product.name}
                                                        className="w-10 h-10 object-cover rounded-md border border-gray-200 bg-gray-100 flex-shrink-0"
                                                    />
                                                ) : (
                                                    <div className="w-10 h-10 rounded-md border border-gray-200 bg-gray-100 flex items-center justify-center flex-shrink-0">
                                                        <Package size={18} className="text-gray-400" />
                                                    </div>
                                                )}
                                                <div>
                                                    <p className="font-medium text-[#202223] group-hover:text-blue-600 transition-colors">{product.name}</p>
                                                    <p className="text-xs text-[#6D7175]">{product.brand}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={cn(
                                                'inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold',
                                                product.inStock
                                                    ? 'bg-[#E3F1DF] text-[#1D6F2B]'
                                                    : 'bg-gray-100 text-gray-500'
                                            )}>
                                                <span className={cn(
                                                    'w-1.5 h-1.5 rounded-full mr-1.5',
                                                    product.inStock ? 'bg-[#22C55E]' : 'bg-gray-400'
                                                )} />
                                                {product.inStock ? 'Active' : 'Out of Stock'}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-[#6D7175]">Inventory not tracked</td>
                                        <td className="px-4 py-3 text-[#6D7175] capitalize">{product.category}</td>
                                        <td className="px-4 py-3 text-[#6D7175]">3</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="text-center mt-6">
                    <a href="#" className="text-[#005BD3] hover:underline text-sm">Learn more about products</a>
                </div>
            </div>
        </div>
    );
}

function ProductUploadView() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const { addProduct } = useProductStore();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const form = e.target as HTMLFormElement;
        const formData = new FormData(form);

        const name = formData.get('name') as string;
        const brand = formData.get('brand') as string;
        const price = parseFloat(formData.get('price') as string);
        const category = formData.get('category') as 'watches' | 'sunglasses' | 'jewelry';
        const description = formData.get('description') as string;
        const specsRaw = formData.get('specs') as string;

        const features = specsRaw.split('\n').map(s => s.trim()).filter(s => s.length > 0);

        // Fallback placeholder image logic if none selected
        const fallbackImage = category === 'watches'
            ? 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80'
            : category === 'sunglasses'
                ? 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80'
                : 'https://images.unsplash.com/photo-1599643478524-fb66f7d08316?auto=format&fit=crop&q=80';

        // Mock network request delay
        setTimeout(() => {
            addProduct({
                name,
                brand,
                price,
                category,
                description,
                features,
                images: [selectedImage || fallbackImage],
                isNew: true,
            });

            setIsSubmitting(false);
            setIsSuccess(true);
            setTimeout(() => setIsSuccess(false), 5000);
            form.reset();
            setSelectedImage(null);
        }, 1200);
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8">
            <div className="mb-8">
                <h1 className="font-serif text-3xl mb-2">Upload New Product</h1>
                <p className="text-muted text-sm">Add a new luxury asset to the storefront catalogue.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 bg-white/5 border border-white/10 p-6 md:p-8 relative">
                {/* Image Upload Area */}
                <div className="space-y-4">
                    <h3 className="text-sm uppercase tracking-widest text-muted border-b border-white/10 pb-2">Product Imagery</h3>

                    <label className="border-2 border-dashed border-white/20 hover:border-accent/50 transition-colors rounded-sm h-64 flex flex-col items-center justify-center cursor-pointer group bg-black/20 relative overflow-hidden">
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                    setSelectedImage(URL.createObjectURL(e.target.files[0]));
                                }
                            }}
                        />

                        {selectedImage ? (
                            <img src={selectedImage} alt="Preview" className="w-full h-full object-contain p-2" />
                        ) : (
                            <>
                                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <ImageIcon className="text-muted group-hover:text-accent transition-colors" size={32} />
                                </div>
                                <p className="font-medium mb-1">Click to upload product picture</p>
                                <p className="text-xs text-muted">Supports JPG, PNG, WEBP (Max 10MB)</p>
                            </>
                        )}
                    </label>
                </div>

                {/* Product Details */}
                <div className="space-y-4">
                    <h3 className="text-sm uppercase tracking-widest text-muted border-b border-white/10 pb-2">Core Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-muted">Product Name</label>
                            <input name="name" required type="text" className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors" placeholder="e.g. Submariner Date" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-muted">Brand</label>
                            <input name="brand" required type="text" className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors" placeholder="e.g. Rolex" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-muted">Price (USD)</label>
                            <input name="price" required type="number" min="0" step="0.01" className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors" placeholder="e.g. 15400" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-muted">Category</label>
                            <select name="category" className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors [&>option]:bg-background">
                                <option value="watches">Watches</option>
                                <option value="sunglasses">Sunglasses</option>
                                <option value="jewelry">Fine Jewelry</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-4 pt-4">
                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-muted">Full Description</label>
                            <textarea name="description" required rows={4} className="w-full bg-transparent border border-white/20 p-4 focus:outline-none focus:border-accent transition-colors resize-none" placeholder="e.g. The Oyster Perpetual Submariner Date in Oystersteel with a Cerachrom bezel insert in black ceramic and a black dial with large luminescent hour markers."></textarea>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs uppercase tracking-widest text-muted flex items-center gap-2">
                                Specifications <span className="text-muted/50 normal-case tracking-normal">(One per line)</span>
                            </label>
                            <textarea name="specs" required rows={5} className="w-full bg-transparent border border-white/20 p-4 focus:outline-none focus:border-accent transition-colors resize-none leading-relaxed" placeholder="e.g.&#10;41mm Case&#10;Oystersteel&#10;Waterproof to 300m&#10;Calibre 3235"></textarea>
                        </div>
                    </div>
                </div>

                {/* Status / Submit */}
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex-1 w-full">
                        {isSuccess && (
                            <div className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 p-4 rounded-sm flex items-center gap-3 w-full animate-fade-in">
                                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="text-sm font-medium tracking-wide">Product successfully uploaded to the storefront.</span>
                            </div>
                        )}
                    </div>

                    <Button type="submit" size="lg" disabled={isSubmitting} className="w-full sm:w-auto shrink-0">
                        {isSubmitting ? 'Uploading...' : 'Upload Product'}
                    </Button>
                </div>
            </form>
        </div>
    );
}

function EmptyState({ icon, title, description, actionText }: { icon: React.ReactNode, title: string, description: string, actionText?: string }) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-12 flex flex-col items-center justify-center text-center shadow-sm max-w-4xl mx-auto font-sans">
            <div className="mb-6 relative">
                {icon}
            </div>
            <h2 className="text-[#202223] font-semibold text-lg mb-4">{title}</h2>
            <p className="text-[#6D7175] text-sm max-w-md mb-6">{description}</p>
            {actionText && (
                <button className="bg-[#303030] hover:bg-[#1a1a1a] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                    {actionText}
                </button>
            )}
        </div>
    );
}

function OrdersFeed() {
    const { orders, updateOrderStatus } = useOrderStore();
    const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
                if (selectedOrder) {
                    e.preventDefault();
                    window.print();
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedOrder]);

    if (orders.length === 0) {
        return (
            <div className="p-8">
                <EmptyState
                    icon={
                        <div className="w-48 h-48 bg-[#E3F1DF] rounded-full flex items-center justify-center relative overflow-hidden">
                            {/* Decorative background circle mimicking screenshot */}
                            <div className="absolute bottom-0 w-full h-1/3 bg-[#338A7E]" />
                            <div className="relative bg-white shadow-sm border border-gray-200 w-24 h-32 rounded-sm p-4 flex flex-col gap-3 -mt-4">
                                <div className="w-8 h-2 bg-[#2C6ECB] rounded-full" />
                                <div className="w-full h-[1px] bg-gray-100 mt-2" />
                                <div className="flex gap-2">
                                    <div className="w-8 h-8 bg-[#6EB5B0] rounded-sm clip-polygon-tag flex items-center justify-center" />
                                    <div className="flex flex-col justify-center gap-1">
                                        <div className="w-6 h-1 bg-gray-200 rounded-full" />
                                        <div className="w-4 h-1 bg-gray-200 rounded-full" />
                                    </div>
                                </div>
                                <div className="w-full h-[1px] bg-gray-100" />
                                <div className="flex gap-2">
                                    <div className="w-6 h-8 bg-[#D87D65] rounded-t-sm mx-1" />
                                    <div className="flex flex-col justify-center gap-1">
                                        <div className="w-6 h-1 bg-gray-200 rounded-full" />
                                        <div className="w-4 h-1 bg-gray-200 rounded-full" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    }
                    title="Your orders will show here"
                    description="To get orders and accept payments from customers, you need to select a plan. You'll only be charged for your plan after your free trial ends."
                    actionText="Select plan"
                />
            </div>
        );
    }

    return (
        <div className="p-8 max-w-6xl mx-auto space-y-6">
            {/* LALA Dark UI for actual feed */}
            {orders.map((order) => (
                <div key={order.id} className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-xl shadow-sm">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-white/10">
                        <div>
                            <h3 className="font-serif text-xl tracking-wide text-white">{order.id}</h3>
                            <p className="text-sm text-gray-400 mt-1">{new Date(order.date).toLocaleDateString()} • {order.customerName}</p>
                            <p className="text-sm text-gray-400">{order.email}</p>
                        </div>
                        <div className="text-left md:text-right flex flex-col items-start md:items-end gap-2">
                            <div>
                                <p className="font-serif text-2xl mb-1 text-white">{formatPrice(order.total)}</p>
                                <span className="px-3 py-1 bg-accent/20 text-accent text-[10px] uppercase tracking-widest rounded-sm inline-block font-medium">
                                    {order.status}
                                </span>
                            </div>
                            <button
                                onClick={() => setSelectedOrder(order)}
                                className="text-xs uppercase tracking-widest text-accent hover:text-white transition-colors border border-accent hover:bg-accent/20 px-3 py-1.5 rounded-sm"
                            >
                                View Details
                            </button>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-xs uppercase tracking-widest text-gray-500">Order Contents</h4>
                        {order.items.map((item, idx) => (
                            <div key={`${item.id}-${idx}`} className="flex items-center gap-4 border border-white/5 bg-black/20 p-4 rounded-lg">
                                <img src={item.image} alt={item.name} className="w-12 h-16 object-cover bg-white/5 rounded-sm" />
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-white">{item.name}</p>
                                    <p className="text-xs text-gray-400 uppercase tracking-wider">{item.brand}</p>
                                </div>
                                <div className="text-sm text-white">
                                    <span>Qty: {item.quantity}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            {/* View Order Modal (LALA Native Styling) */}
            {selectedOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 print:bg-transparent print:p-0">
                    <div id="print-section" className="bg-[#111] border border-white/10 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden text-white font-sans print:bg-white print:text-black print:border-none print:shadow-none print:max-h-none print:h-auto print:w-full">

                        {/* Modal Header */}
                        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-white/5 print:hidden">
                            <h2 className="text-lg font-serif tracking-widest uppercase">Order Details</h2>
                            <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-white transition-colors p-1">
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 overflow-y-auto flex-1 space-y-8">

                            {/* Top Info Row */}
                            <div className="flex flex-col md:flex-row justify-between gap-6 pb-6 border-b border-white/10">
                                <div>
                                    <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Order Ref</p>
                                    <p className="font-serif text-xl tracking-wide">{selectedOrder.id}</p>
                                    <div className="mt-3 print:hidden">
                                        <select
                                            value={selectedOrder.status.toLowerCase()}
                                            onChange={(e) => {
                                                const newStatus = e.target.value as any;
                                                updateOrderStatus(selectedOrder.id, newStatus);
                                                setSelectedOrder({ ...selectedOrder, status: newStatus });
                                            }}
                                            className="bg-accent/20 border border-accent/20 text-accent text-[10px] uppercase tracking-widest rounded-sm px-3 py-1.5 focus:outline-none focus:border-accent cursor-pointer appearance-none font-medium"
                                        >
                                            <option value="pending" className="bg-[#111] text-accent">Pending</option>
                                            <option value="processing" className="bg-[#111] text-accent">Processing</option>
                                            <option value="shipped" className="bg-[#111] text-accent">Shipped</option>
                                            <option value="delivered" className="bg-[#111] text-accent">Delivered</option>
                                            <option value="cancelled" className="bg-[#111] text-accent">Cancelled</option>
                                        </select>
                                    </div>
                                    <div className="mt-3 hidden print:block text-sm font-bold uppercase">
                                        Status: {selectedOrder.status}
                                    </div>
                                </div>
                                <div className="md:text-right">
                                    <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">Date Placed</p>
                                    <p className="text-sm font-medium tracking-wide">{new Date(selectedOrder.date).toLocaleString()}</p>
                                </div>
                            </div>

                            {/* Customer & Shipping Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-6 border-b border-white/10">
                                <div>
                                    <h3 className="text-xs uppercase tracking-widest text-accent mb-3 flex items-center gap-2">
                                        <Users size={14} /> Customer Contact
                                    </h3>
                                    <div className="space-y-2 bg-white/5 p-4 rounded-lg border border-white/5">
                                        <p className="font-medium">{selectedOrder.customerName}</p>
                                        <p className="text-sm text-gray-400">{selectedOrder.email}</p>
                                        <p className="text-sm text-gray-400">{selectedOrder.phone}</p>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-xs uppercase tracking-widest text-accent mb-3 flex items-center gap-2">
                                        <Home size={14} /> Shipping Destination
                                    </h3>
                                    <div className="space-y-2 bg-white/5 p-4 rounded-lg border border-white/5">
                                        <p className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
                                            {selectedOrder.shippingAddress?.fullName}<br />
                                            {selectedOrder.shippingAddress?.address}<br />
                                            {selectedOrder.shippingAddress?.city}, {selectedOrder.shippingAddress?.postalCode}<br />
                                            {selectedOrder.shippingAddress?.country || "Pakistan"}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Order Items */}
                            <div>
                                <h3 className="text-xs uppercase tracking-widest text-accent mb-4 flex items-center gap-2">
                                    <Package size={14} /> Purchased Items ({selectedOrder.items.length})
                                </h3>
                                <div className="space-y-3">
                                    {selectedOrder.items.map((item: any, idx: number) => (
                                        <div key={`${item.id}-${idx}`} className="flex items-center justify-between gap-4 border border-white/5 bg-black/40 p-3 rounded-lg">
                                            <div className="flex items-center gap-4">
                                                <img src={item.image} alt={item.name} className="w-12 h-16 object-cover bg-white/5 rounded-sm" />
                                                <div>
                                                    <p className="text-sm font-medium">{item.name}</p>
                                                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">{item.brand}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm">{formatPrice(item.price)}</p>
                                                <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Totals */}
                            <div className="flex justify-end pt-4">
                                <div className="w-full md:w-1/2 space-y-3">
                                    <div className="flex justify-between text-sm text-gray-400">
                                        <span>Subtotal</span>
                                        <span>{formatPrice(selectedOrder.total - 300)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-400">
                                        <span>Shipping (Advance)</span>
                                        <span>Rs. 300</span>
                                    </div>
                                    <div className="flex justify-between font-serif text-xl text-white pt-3 border-t border-white/10">
                                        <span>Total</span>
                                        <span>{formatPrice(selectedOrder.total)}</span>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Modal Footer */}
                        <div className="px-6 py-4 border-t border-white/10 bg-white/5 flex justify-end gap-3 print:hidden">
                            <button
                                onClick={() => window.print()}
                                className="px-4 py-2 text-xs uppercase tracking-widest font-medium text-white border border-white/20 hover:bg-white/10 rounded-sm transition-colors flex items-center gap-2"
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
                                Print
                            </button>
                            <button
                                onClick={() => setSelectedOrder(null)}
                                className="px-6 py-2 text-xs uppercase tracking-widest font-medium text-black bg-white hover:bg-gray-200 rounded-sm transition-colors"
                            >
                                Close View
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function DraftsView() {
    return (
        <div className="p-8">
            <EmptyState
                icon={
                    <div className="w-48 h-48 bg-[#F4F6F8] rounded-full flex items-center justify-center relative overflow-hidden border border-gray-100">
                        <div className="absolute bottom-0 w-full h-1/4 bg-[#419D94]" />
                        <div className="relative bg-white shadow-sm border border-gray-200 w-28 h-36 rounded-sm p-4 flex flex-col gap-3 -mt-2">
                            <div className="w-10 h-8 bg-[#D87D65] rounded-sm flex items-center justify-center">
                                {/* T-shirt SVG mock */}
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" /></svg>
                            </div>
                            <div className="flex gap-2 items-center">
                                <div className="w-3 h-3 bg-red-400 rounded-full" />
                                <div className="w-12 h-2 bg-gray-200 rounded-full" />
                            </div>
                            <div className="w-full h-[1px] bg-gray-100 my-1" />
                            <div className="w-16 h-2 bg-gray-200 rounded-full" />
                            <div className="w-12 h-2 bg-gray-200 rounded-full" />
                        </div>
                    </div>
                }
                title="Manually create orders and invoices"
                description="Use draft orders to take orders over the phone, email invoices to customers, and collect payments."
                actionText="Create draft order"
            />
            <div className="text-center mt-6">
                <a href="#" className="text-[#005BD3] hover:underline text-sm shadow-none">Learn more about creating draft orders</a>
            </div>
        </div>
    );
}

function AbandonedCheckoutsView() {
    return (
        <div className="p-8">
            <EmptyState
                icon={
                    <div className="w-48 h-48 bg-[#F4F6F8] rounded-full flex items-center justify-center relative overflow-hidden border border-gray-100">
                        <div className="absolute bottom-4 w-3/4 h-2 bg-[#D1D5DB] rounded-full blur-sm" />
                        <div className="relative flex items-center justify-center">
                            {/* Shopping cart sketch */}
                            <ShoppingCart size={80} className="text-[#136152]" strokeWidth={1.5} />

                            {/* Notification badge */}
                            <div className="absolute -top-2 -right-4 w-10 h-10 bg-[#ED7F69] rounded-full flex items-center justify-center text-white font-bold shadow-md border-2 border-white">
                                <XSquare size={20} fill="white" className="text-[#ED7F69]" strokeWidth={1} />
                            </div>

                            {/* Boxes in cart Mock */}
                            <div className="absolute top-4 left-6 w-10 h-10 bg-gray-300 rounded-sm opacity-80 rotate-12" />
                            <div className="absolute top-6 left-8 w-12 h-8 bg-gray-400 rounded-sm opacity-90 -rotate-3" />
                        </div>
                    </div>
                }
                title="Abandoned checkouts will show here"
                description="See when customers put an item in their cart but don't check out. You can also email customers a link to their cart."
            />
            <div className="text-center mt-6">
                <a href="#" className="text-[#005BD3] hover:underline text-sm shadow-none">Learn more about abandoned checkouts</a>
            </div>
        </div>
    );
}

function OrdersView() {
    const location = useLocation();
    const navigate = useNavigate();

    const tabs = [
        { name: 'All', path: '/admin/orders', exact: true },
        { name: 'Drafts', path: '/admin/orders/drafts', exact: false },
        { name: 'Abandoned checkouts', path: '/admin/orders/abandoned', exact: false },
    ];

    const currentTitle = location.pathname.includes('drafts')
        ? 'Drafts'
        : location.pathname.includes('abandoned')
            ? 'Abandoned checkouts'
            : 'Orders';

    return (
        <div className="flex-1 bg-[#F4F6F8] text-[#202223] flex flex-col min-h-full font-sans">
            {/* Shopify-style Header */}
            <div className="px-8 py-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {location.pathname.includes('drafts') && <FileText className="text-gray-500" size={24} />}
                    {location.pathname.includes('abandoned') && <ShoppingBag className="text-gray-500" size={24} />}
                    <h1 className="text-xl font-bold">{currentTitle}</h1>
                </div>

                {location.pathname === '/admin/orders' && (
                    <button className="bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm flex items-center gap-2 transition-colors">
                        More actions <ChevronDown size={14} />
                    </button>
                )}
            </div>

            {/* Sub-navigation Tabs */}
            {(location.pathname === '/admin/orders' || location.pathname === '/admin/orders/drafts' || location.pathname === '/admin/orders/abandoned') && (
                <div className="px-8 border-b border-gray-200 sticky top-0 bg-[#F4F6F8] z-10">
                    <div className="flex gap-6 relative top-[1px]">
                        {tabs.map((tab) => {
                            const isSelected = tab.exact
                                ? location.pathname === tab.path
                                : location.pathname.startsWith(tab.path);

                            return (
                                <button
                                    key={tab.name}
                                    onClick={() => navigate(tab.path)}
                                    className={cn(
                                        "py-3 px-1 text-sm font-medium transition-colors border-b-2 whitespace-nowrap",
                                        isSelected
                                            ? "border-[#1F2124] text-[#1F2124]"
                                            : "border-transparent text-[#6D7175] hover:text-[#202223] hover:border-gray-300"
                                    )}
                                >
                                    {tab.name}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Nested Routes Container */}
            <div className="flex-1">
                <Routes>
                    <Route index element={<OrdersFeed />} />
                    <Route path="drafts" element={<DraftsView />} />
                    <Route path="abandoned" element={<AbandonedCheckoutsView />} />
                </Routes>
            </div>
        </div>
    );
}

function LoginView() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    // We only need local state for login right now. 
    // The successful sign in will trigger onAuthStateChange which updates the global useAuthStore.

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        // Real Supabase Authentication required for live database edits


        const { error: authError } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (authError) {
            setError(authError.message);
            setPassword('');
        }

        setIsLoading(false);
    };

    return (
        <div className="flex-1 flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white/5 border border-white/10 p-8 space-y-8">
                <div className="text-center">
                    <h1 className="font-serif text-3xl mb-2">Admin Portal</h1>
                    <p className="text-muted text-sm">Sign in to manage the LALA store.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-muted">Email address</label>
                        <input
                            type="email"
                            required
                            autoFocus
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors"
                            placeholder="admin@lalafashion.com"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-muted">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-accent transition-colors"
                            placeholder="••••••••"
                        />
                        {error && (
                            <p className="text-red-400 text-xs mt-1 animate-fade-in">{error}</p>
                        )}
                    </div>

                    <Button type="submit" disabled={isLoading} className="w-full py-4 text-base">
                        {isLoading ? 'Authenticating...' : 'Authenticate'}
                    </Button>
                </form>
            </div>
        </div>
    );
}

function CustomersFeed() {
    const { orders } = useOrderStore();

    const customers = Array.from(
        new Map(
            orders.map(o => [o.email, {
                name: o.customerName,
                email: o.email,
                orders: orders.filter(x => x.email === o.email).length,
                totalSpent: orders.filter(x => x.email === o.email).reduce((sum, x) => sum + x.total, 0),
                date: o.date,
            }])
        ).values()
    );

    if (customers.length === 0) {
        return (
            <div className="px-8 pb-8 space-y-4">
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                    <div className="flex items-center justify-between px-10 py-12">
                        <div className="max-w-sm">
                            <h2 className="text-xl font-bold text-[#202223] mb-2">Everything customers-related in one place</h2>
                            <p className="text-[#6D7175] text-sm mb-6">Manage customer details, see customer order history, and group customers into segments.</p>
                            <div className="flex gap-3">
                                <button className="bg-[#303030] hover:bg-[#1a1a1a] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">Add customer</button>
                                <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm transition-colors">Import customers</button>
                            </div>
                        </div>
                        <div className="hidden md:block relative w-48 h-40 shrink-0">
                            <div className="absolute right-0 top-2 w-36 h-36 bg-gray-200 rounded-full" />
                            <div className="absolute right-4 top-4 w-28 h-32 bg-[#4DA1A9] rounded-md overflow-hidden flex flex-col items-center justify-end shadow-md">
                                <div className="w-14 h-14 bg-[#F5CBA7] rounded-full mb-1 flex items-end justify-center overflow-hidden">
                                    <div className="w-14 h-10 bg-[#FAE5D3] rounded-full" />
                                    <div className="absolute w-10 h-14 bg-[#1A1A1A] rounded-t-full" style={{ bottom: '0', transform: 'translateY(30%)' }} />
                                </div>
                            </div>
                            <div className="absolute right-0 top-1/2 flex flex-col gap-2 pr-2">
                                <div className="w-16 h-2 bg-gray-300 rounded-full" />
                                <div className="w-10 h-2 bg-gray-200 rounded-full" />
                                <div className="w-14 h-3 bg-[#338A7E] rounded-full mt-2" />
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-gray-100 px-10 py-6 bg-gray-50/50">
                        <h3 className="font-semibold text-sm text-[#202223] mb-1">Get customers with apps</h3>
                        <p className="text-[#6D7175] text-xs mb-4">Grow your customer list by adding a lead capture form to your store and marketing.</p>
                        <button className="bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-gray-50 shadow-sm transition-colors">See app recommendations</button>
                    </div>
                </div>
                <div className="text-center pt-2">
                    <a href="#" className="text-[#005BD3] hover:underline text-sm">Learn more about customers</a>
                </div>
            </div>
        );
    }

    return (
        <div className="px-8 pb-8 space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h2 className="font-semibold text-[#202223]">All Customers <span className="text-[#6D7175] font-normal text-sm ml-1">({customers.length})</span></h2>
                    <div className="flex gap-2">
                        <button className="bg-white border border-gray-300 text-gray-700 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-gray-50 shadow-sm transition-colors">Import customers</button>
                        <button className="bg-[#303030] hover:bg-[#1a1a1a] text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors shadow-sm flex items-center gap-1"><Plus size={14} /> Add customer</button>
                    </div>
                </div>
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 text-[#6D7175] text-xs uppercase tracking-wider">
                            <th className="px-6 py-3 text-left font-semibold">Name</th>
                            <th className="px-6 py-3 text-left font-semibold">Email</th>
                            <th className="px-6 py-3 text-left font-semibold">Orders</th>
                            <th className="px-6 py-3 text-left font-semibold">Total Spent</th>
                            <th className="px-6 py-3 text-left font-semibold">Since</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {customers.map(c => (
                            <tr key={c.email} className="hover:bg-gray-50 transition-colors cursor-pointer">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-accent/20 text-accent font-semibold flex items-center justify-center text-sm uppercase shrink-0">{c.name.charAt(0)}</div>
                                        <span className="font-medium text-[#202223]">{c.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-[#6D7175]">{c.email}</td>
                                <td className="px-6 py-4 text-[#6D7175]">{c.orders}</td>
                                <td className="px-6 py-4 font-medium text-[#202223]">{formatPrice((c as any).totalSpent)}</td>
                                <td className="px-6 py-4 text-[#6D7175]">{new Date(c.date).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="text-center pt-2">
                <a href="#" className="text-[#005BD3] hover:underline text-sm">Learn more about customers</a>
            </div>
        </div>
    );
}

function SegmentsView() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    const segments = [
        { id: '1', name: 'Customers who have purchased at least once', pct: '0%', activity: 'Mar 1, 2026', creator: 'LALA' },
        { id: '2', name: 'Email subscribers', pct: '0%', activity: 'Mar 1, 2026', creator: 'LALA' },
        { id: '3', name: 'Abandoned checkouts in the last 30 days', pct: '0%', activity: 'Mar 1, 2026', creator: 'LALA' },
        { id: '4', name: 'Customers who have purchased more than once', pct: '0%', activity: 'Mar 1, 2026', creator: 'LALA' },
        { id: '5', name: "Customers who haven't purchased", pct: '0%', activity: 'Mar 1, 2026', creator: 'LALA' },
    ];

    const filtered = segments.filter(s =>
        searchTerm === '' || s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleAll = () => setSelectedIds(p => p.length === filtered.length ? [] : filtered.map(s => s.id));
    const toggleOne = (id: string) => setSelectedIds(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

    return (
        <div className="px-8 pb-8">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                {/* Search bar */}
                <div className="px-4 py-3 border-b border-gray-100">
                    <div className="relative">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search segments"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all"
                        />
                    </div>
                </div>

                {/* Table */}
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b border-gray-100 text-[#6D7175] text-xs">
                            <th className="w-10 px-4 py-3 text-left">
                                <input type="checkbox" checked={selectedIds.length === filtered.length && filtered.length > 0} onChange={toggleAll} className="rounded border-gray-300" />
                            </th>
                            <th className="px-4 py-3 text-left font-semibold">Name</th>
                            <th className="px-4 py-3 text-left font-semibold">% of customers</th>
                            <th className="px-4 py-3 text-left font-semibold">
                                <span className="flex items-center gap-1">Last activity <ArrowUpDown size={12} /></span>
                            </th>
                            <th className="px-4 py-3 text-left font-semibold">Created by</th>
                            <th className="w-10 px-4 py-3" />
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filtered.map(seg => (
                            <tr key={seg.id} className={cn('hover:bg-gray-50 transition-colors group', selectedIds.includes(seg.id) && 'bg-blue-50')}>
                                <td className="px-4 py-4" onClick={e => { e.stopPropagation(); toggleOne(seg.id); }}>
                                    <input type="checkbox" checked={selectedIds.includes(seg.id)} onChange={() => { }} className="rounded border-gray-300" />
                                </td>
                                <td className="px-4 py-4">
                                    <span className="font-medium text-[#202223] hover:text-blue-600 cursor-pointer group-hover:text-blue-600 transition-colors">{seg.name}</span>
                                </td>
                                <td className="px-4 py-4 text-[#6D7175]">{seg.pct}</td>
                                <td className="px-4 py-4 text-[#6D7175]">Created on {seg.activity}</td>
                                <td className="px-4 py-4">
                                    <div className="flex items-center gap-2">
                                        {/* Shopify-style logo */}
                                        <div className="w-5 h-5 rounded-sm bg-[#95BF47] flex items-center justify-center shrink-0">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                                                <path d="M15.46 2.05c-.12-.014-.23-.022-.34-.022-.97 0-1.87.44-2.47 1.14l-.01.01C12.39 3.43 12 4.14 12 4.93c0 .3.05.6.14.87l1.62 4.95c.04.14.16.24.31.24h3.18c.17 0 .31-.11.35-.28l1.6-4.9c.09-.27.14-.56.14-.86 0-.86-.41-1.63-1.03-2.13-.43-.35-.96-.59-1.49-.68l-.32-.05zM12 5.98c0-.55-.18-1.06-.49-1.47.5-.35 1.11-.53 1.73-.53.88 0 1.66.38 2.19.99l-1.32 4.05h-2.11V5.98zm-1.28-3.56c-.1.01-.21.02-.31.02-.44 0-.86.11-1.24.3-.56.28-1.01.73-1.28 1.28l-1.3 4h3.13V4.93c0-.87-.35-1.66-.92-2.25l-.08-.26zm6.11 6.58H7.17l-3.11 9.52c-.13.39.06.82.44.95.08.03.16.04.25.04h14.5c.41 0 .75-.34.75-.75 0-.07-.01-.14-.03-.21l-3.14-9.55z" />
                                            </svg>
                                        </div>
                                        <span className="text-[#6D7175] text-xs">LALA Fashion</span>
                                    </div>
                                </td>
                                <td className="px-4 py-4">
                                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded-md">
                                        <MoreHorizontal size={16} className="text-gray-400" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="text-center mt-6">
                <a href="#" className="text-[#005BD3] hover:underline text-sm">Learn more about segments</a>
            </div>
        </div>
    );
}

function CustomersView() {
    const location = useLocation();
    const navigate = useNavigate();

    const tabs = [
        { name: 'Customers', path: '/admin/customers', exact: true },
        { name: 'Segments', path: '/admin/customers/segments', exact: false },
    ];

    const isSegments = location.pathname.includes('/segments');

    return (
        <div className="flex-1 bg-[#F4F6F8] text-[#202223] flex flex-col min-h-full font-sans">
            {/* Header */}
            <div className="px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {isSegments ? <UserSquare2 size={22} className="text-gray-600" /> : <Users size={22} className="text-gray-600" />}
                    <h1 className="text-xl font-bold">{isSegments ? 'Segments' : 'Customers'}</h1>
                </div>
                {isSegments && (
                    <button className="bg-[#303030] hover:bg-[#1a1a1a] text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-1.5">
                        <Plus size={16} /> Create segment
                    </button>
                )}
            </div>

            {/* Sub-navigation Tabs */}
            <div className="px-8 border-b border-gray-200 sticky top-0 bg-[#F4F6F8] z-10">
                <div className="flex gap-6 relative top-[1px]">
                    {tabs.map(tab => {
                        const isSelected = tab.exact
                            ? location.pathname === tab.path
                            : location.pathname.startsWith(tab.path);
                        return (
                            <button
                                key={tab.name}
                                onClick={() => navigate(tab.path)}
                                className={cn(
                                    'py-3 px-1 text-sm font-medium transition-colors border-b-2 whitespace-nowrap',
                                    isSelected
                                        ? 'border-[#1F2124] text-[#1F2124]'
                                        : 'border-transparent text-[#6D7175] hover:text-[#202223] hover:border-gray-300'
                                )}
                            >
                                {tab.name}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Nested Routes */}
            <div className="flex-1 pt-6">
                <Routes>
                    <Route index element={<CustomersFeed />} />
                    <Route path="segments" element={<SegmentsView />} />
                </Routes>
            </div>
        </div>
    );
}

function MarketingEmptyState({ icon, title, description, cta }: { icon: React.ReactNode; title: string; description: string; cta?: string }) {
    return (
        <div className="px-8 pb-8">
            <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                <div className="flex flex-col items-center text-center px-12 py-16 gap-5">
                    <div className="w-20 h-20 rounded-2xl bg-[#F4F6F8] border border-gray-200 flex items-center justify-center text-gray-400 mb-2">
                        {icon}
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-[#202223] mb-1">{title}</h2>
                        <p className="text-[#6D7175] text-sm max-w-md mx-auto">{description}</p>
                    </div>
                    {cta && (
                        <button className="bg-[#303030] hover:bg-[#1a1a1a] text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                            {cta}
                        </button>
                    )}
                </div>
            </div>
            <div className="text-center mt-6">
                <a href="#" className="text-[#005BD3] hover:underline text-sm">Learn more about marketing</a>
            </div>
        </div>
    );
}

function MarketingView() {
    const location = useLocation();
    const navigate = useNavigate();

    const tabs = [
        { name: 'Campaigns', path: '/admin/marketing/campaigns' },
        { name: 'Attribution', path: '/admin/marketing/attribution' },
        { name: 'Automations', path: '/admin/marketing/automations' },
    ];

    const currentTab = tabs.find(t => location.pathname.startsWith(t.path))?.name ?? 'Campaigns';

    return (
        <div className="flex-1 bg-[#F4F6F8] text-[#202223] flex flex-col min-h-full font-sans">
            {/* Header */}
            <div className="px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <MousePointerClick size={22} className="text-gray-600" />
                    <h1 className="text-xl font-bold">Marketing</h1>
                </div>
                {currentTab === 'Campaigns' && (
                    <button className="bg-[#303030] hover:bg-[#1a1a1a] text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-1.5">
                        <Plus size={16} /> Create campaign
                    </button>
                )}
                {currentTab === 'Automations' && (
                    <button className="bg-[#303030] hover:bg-[#1a1a1a] text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-1.5">
                        <Plus size={16} /> Create automation
                    </button>
                )}
            </div>

            {/* Sub-navigation Tabs */}
            <div className="px-8 border-b border-gray-200 sticky top-0 bg-[#F4F6F8] z-10">
                <div className="flex gap-6 relative top-[1px]">
                    {tabs.map(tab => {
                        const isSelected = location.pathname.startsWith(tab.path);
                        return (
                            <button
                                key={tab.name}
                                onClick={() => navigate(tab.path)}
                                className={cn(
                                    'py-3 px-1 text-sm font-medium transition-colors border-b-2 whitespace-nowrap',
                                    isSelected
                                        ? 'border-[#1F2124] text-[#1F2124]'
                                        : 'border-transparent text-[#6D7175] hover:text-[#202223] hover:border-gray-300'
                                )}
                            >
                                {tab.name}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Nested Routes */}
            <div className="flex-1 pt-6">
                <Routes>
                    <Route index element={<MarketingEmptyState icon={<Megaphone size={36} />} title="Reach your customers with targeted campaigns" description="Create email, SMS, and social media campaigns to drive traffic and boost sales." cta="Create campaign" />} />
                    <Route path="campaigns" element={<MarketingEmptyState icon={<Megaphone size={36} />} title="Reach your customers with targeted campaigns" description="Create email, SMS, and social media campaigns to drive traffic and boost sales." cta="Create campaign" />} />
                    <Route path="attribution" element={<MarketingEmptyState icon={<GitPullRequest size={36} />} title="Track where your customers come from" description="Connect marketing channels and see which ones are driving the most sales for LALA Fashion." />} />
                    <Route path="automations" element={<MarketingEmptyState icon={<AutomateIcon size={36} />} title="Put your marketing on autopilot" description="Set up automated messages that engage shoppers at key moments — abandoned cart, welcome series, order follow-ups, and more." cta="Create automation" />} />
                </Routes>
            </div>
        </div>
    );
}
function DashboardView() {
    const { orders, fetchOrders } = useOrderStore();

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    const totalOrders = orders.length;
    const totalSales = orders.reduce((sum, order) => sum + order.total, 0);

    return (
        <div className="flex-1 bg-[#F4F6F8] text-[#202223] flex flex-col min-h-full font-sans overflow-y-auto">
            <div className="max-w-5xl mx-auto w-full px-4 md:px-8 py-8 space-y-6">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
                    <h1 className="text-xl font-bold">Home</h1>
                    <div className="flex items-center gap-3">
                        <button className="bg-white border text-[#202223] border-gray-300 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-50 shadow-sm flex items-center gap-2">
                            Today <ChevronDown size={14} />
                        </button>
                    </div>
                </div>

                {/* Setup Guide Card */}
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 relative overflow-hidden">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                        <div className="z-10 relative">
                            <h2 className="text-[#202223] font-semibold text-base mb-1">Setup guide</h2>
                            <p className="text-[#6D7175] text-sm mb-4">Use this personalized guide to get your store up and running.</p>

                            <div className="space-y-4 max-w-lg">
                                <div className="flex gap-3 items-start group">
                                    <div className="mt-0.5">
                                        <div className="w-5 h-5 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50 text-transparent hover:border-gray-400 cursor-pointer">
                                            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M3.24 6.75L1.6 5.16l-.88.88 2.52 2.52 5.04-5.04-.88-.88-4.16 4.1z" /></svg>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-[#202223] font-medium text-sm group-hover:underline cursor-pointer">Customize your online store</h3>
                                        <p className="text-[#6D7175] text-xs mt-1">Choose a theme and add your logo, colors, and images to reflect your brand.</p>
                                        <button className="mt-3 bg-[#303030] hover:bg-[#1a1a1a] text-white px-3 py-1.5 rounded-lg text-xs font-medium transition-colors shadow-sm">Customize theme</button>
                                    </div>
                                </div>
                                <div className="w-full h-[1px] bg-gray-100 ml-8" />
                                <div className="flex gap-3 items-start group opacity-70">
                                    <div className="mt-0.5">
                                        <div className="w-5 h-5 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50 text-transparent hover:border-gray-400 cursor-pointer"></div>
                                    </div>
                                    <div>
                                        <h3 className="text-[#202223] font-medium text-sm group-hover:underline cursor-pointer">Add your first product</h3>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="hidden sm:block right-0 bottom-0 absolute h-full w-1/3 min-w-[200px] bg-gradient-to-l from-blue-50/50 to-transparent pointer-events-none">
                            <div className="absolute right-4 bottom-4 w-32 h-32 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiM5QzlDOTkiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzR2LTRoLTJ2NGgtNHYyaDR2NGgydi00aDR2LTJoLTR6bTAtMzBWaEhWMHY0aHh2NGgyeC00aDRWMGgtNHptMCBodC0yaC0ydi0yaDJ2LTJoMnYyaDJ2MmgtMnpNMzYgMzRoLTR2NGgydjRoMnYtNGgydi00aC0yem0wLTIyaDRWMGh2NGgydjJoLTh2MWgydjJWM2gtNHptLTh2MmgydjJoMnYLTJoMnoiLz48L2c+PC9nPjwvc3ZnPg==')]" />
                        </div>
                    </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 relative overflow-hidden group hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex justify-between items-start mb-2">
                            <p className="border-b border-dashed border-gray-400 text-[#202223] text-sm font-medium">Total sales</p>
                            <span className="text-gray-400 group-hover:text-gray-600"><TrendingUp size={16} /></span>
                        </div>
                        <h3 className="text-2xl font-bold text-[#202223] mb-1">Rs. {totalSales.toLocaleString()}</h3>
                        <p className="text-xs text-[#6D7175]">Live Data</p>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 relative overflow-hidden group hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex justify-between items-start mb-2">
                            <p className="border-b border-dashed border-gray-400 text-[#202223] text-sm font-medium">Online store sessions</p>
                            <span className="text-gray-400 group-hover:text-gray-600"><Users size={16} /></span>
                        </div>
                        <h3 className="text-2xl font-bold text-[#202223] mb-1">0</h3>
                        <p className="text-xs text-[#6D7175]">_</p>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 relative overflow-hidden group hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex justify-between items-start mb-2">
                            <p className="border-b border-dashed border-gray-400 text-[#202223] text-sm font-medium">Store conversion rate</p>
                            <span className="text-gray-400 group-hover:text-gray-600"><Percent size={16} /></span>
                        </div>
                        <h3 className="text-2xl font-bold text-[#202223] mb-1">0%</h3>
                        <p className="text-xs text-[#6D7175]">_</p>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 relative overflow-hidden group hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex justify-between items-start mb-2">
                            <p className="border-b border-dashed border-gray-400 text-[#202223] text-sm font-medium">Total orders</p>
                            <span className="text-gray-400 group-hover:text-gray-600"><Package size={16} /></span>
                        </div>
                        <h3 className="text-2xl font-bold text-[#202223] mb-1">{totalOrders}</h3>
                        <p className="text-xs text-[#6D7175]">Live Data</p>
                    </div>
                </div>

                {/* Additional Sections row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl shadow-sm p-5">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-[#202223] font-semibold text-base">Sessions by location</h2>
                            <button className="text-[#005BD3] hover:underline text-sm font-medium">View report</button>
                        </div>
                        <div className="h-64 flex flex-col items-center justify-center text-center text-gray-400">
                            <Globe size={48} className="mb-3 text-gray-300" />
                            <p className="font-medium text-[#202223]">No data to display yet</p>
                            <p className="text-sm mt-1">There were no sessions from your region in this time period.</p>
                        </div>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 flex flex-col">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-[#202223] font-semibold text-base">Store activity</h2>
                        </div>
                        <div className="flex-1 flex flex-col items-center justify-center text-center">
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-3">
                                <Search size={24} className="text-gray-400" />
                            </div>
                            <p className="text-sm text-[#6D7175]">Recent activity will show up here once you launch the store.</p>
                        </div>
                    </div>
                </div>

                {/* Footer text */}
                <div className="text-center pt-8 pb-4">
                    <p className="text-sm text-[#6D7175]">Powered by <a href="#" className="font-medium text-[#202223] hover:underline">LALA Fashion Ecommerce Protocol</a></p>
                </div>
            </div>
        </div>
    );
}

function DiscountsView() {
    const { products, updateProductPrice } = useProductStore();
    const [editingProductId, setEditingProductId] = useState<string | null>(null);
    const [editPrice, setEditPrice] = useState<string>('');
    const [editCompareAt, setEditCompareAt] = useState<string>('');

    const startEditing = (product: any) => {
        setEditingProductId(product.id);
        setEditPrice(product.price.toString());
        setEditCompareAt(product.compareAtPrice ? product.compareAtPrice.toString() : '');
    };

    const handleSave = async (id: string) => {
        const newPriceNum = parseFloat(editPrice);
        const newCompareNum = editCompareAt ? parseFloat(editCompareAt) : undefined;

        if (!isNaN(newPriceNum)) {
            try {
                await updateProductPrice(id, newPriceNum, newCompareNum);
                setEditingProductId(null);
            } catch (error: any) {
                alert(`Failed to save discount: ${error?.message || "Permission Denied. Are you logged in with a real Supabase account?"}`);
            }
        } else {
            setEditingProductId(null);
        }
    };

    return (
        <div className="flex-1 bg-[#F4F6F8] text-[#202223] flex flex-col min-h-full font-sans">
            <div className="px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Percent size={22} className="text-gray-600" />
                    <h1 className="text-xl font-bold">Manage Discounts</h1>
                </div>
            </div>

            <div className="flex-1 px-8 pb-8">
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-200 bg-gray-50/50">
                                <th className="py-3 px-4 font-semibold text-sm text-gray-700">Product</th>
                                <th className="py-3 px-4 font-semibold text-sm text-gray-700">Status</th>
                                <th className="py-3 px-4 font-semibold text-sm text-gray-700">Price</th>
                                <th className="py-3 px-4 font-semibold text-sm text-gray-700">Compare at</th>
                                <th className="py-3 px-4 font-semibold text-sm text-gray-700 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => {
                                const isEditing = editingProductId === product.id;
                                const isDiscounted = product.compareAtPrice && product.compareAtPrice > product.price;

                                return (
                                    <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50/30 transition-colors">
                                        <td className="py-3 px-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded border border-gray-200 overflow-hidden bg-gray-50 flex-shrink-0">
                                                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-sm">{product.name}</p>
                                                    <p className="text-xs text-gray-500">{product.brand}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">
                                            {isDiscounted ? (
                                                <span className="bg-[#cc0000]/10 text-[#cc0000] text-xs font-semibold px-2 py-1 rounded-full">On Sale</span>
                                            ) : (
                                                <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-1 rounded-full">Normal</span>
                                            )}
                                        </td>
                                        <td className="py-3 px-4">
                                            {isEditing ? (
                                                <div className="flex items-center gap-1">
                                                    <span className="text-gray-500 text-sm">$</span>
                                                    <input
                                                        type="number"
                                                        value={editPrice}
                                                        onChange={(e) => setEditPrice(e.target.value)}
                                                        className="w-20 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-accent"
                                                    />
                                                </div>
                                            ) : (
                                                <span className={cn("text-sm", isDiscounted ? "text-[#cc0000] font-medium" : "")}>
                                                    {formatPrice(product.price)}
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-3 px-4">
                                            {isEditing ? (
                                                <div className="flex items-center gap-1">
                                                    <span className="text-gray-500 text-sm">$</span>
                                                    <input
                                                        type="number"
                                                        value={editCompareAt}
                                                        onChange={(e) => setEditCompareAt(e.target.value)}
                                                        placeholder="None"
                                                        className="w-20 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:border-accent"
                                                    />
                                                </div>
                                            ) : (
                                                <span className="text-sm text-gray-500 line-through">
                                                    {product.compareAtPrice ? formatPrice(product.compareAtPrice) : '-'}
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-3 px-4 text-right">
                                            {isEditing ? (
                                                <div className="flex items-center justify-end gap-2">
                                                    <button onClick={() => setEditingProductId(null)} className="text-xs font-medium text-gray-600 hover:text-gray-900 border border-gray-300 rounded px-2 py-1">Cancel</button>
                                                    <button onClick={() => handleSave(product.id)} className="text-xs font-medium text-white bg-[#303030] hover:bg-[#1a1a1a] rounded px-3 py-1">Save</button>
                                                </div>
                                            ) : (
                                                <button onClick={() => startEditing(product)} className="text-sm text-[#005BD3] hover:underline font-medium">Edit Prices</button>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function MessagesView() {
    const [messages, setMessages] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedMessage, setSelectedMessage] = useState<any | null>(null);

    const fetchMessages = async () => {
        setIsLoading(true);
        const { data, error } = await supabase
            .from('contacts')
            .select('*')
            .order('created_at', { ascending: false });

        if (!error && data) {
            setMessages(data);
        }
        setIsLoading(false);
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    const markAsRead = async (id: string, currentStatus: string) => {
        if (currentStatus === 'read') return;

        await supabase
            .from('contacts')
            .update({ status: 'read' })
            .eq('id', id);

        setMessages(messages.map(m => m.id === id ? { ...m, status: 'read' } : m));
    };

    const handleViewMessage = (msg: any) => {
        setSelectedMessage(msg);
        if (msg.status === 'new') {
            markAsRead(msg.id, msg.status);
        }
    };

    const deleteMessage = async (id: string) => {
        if (!window.confirm("Are you sure you want to delete this message?")) return;

        await supabase
            .from('contacts')
            .delete()
            .eq('id', id);

        setMessages(messages.filter(m => m.id !== id));
    };

    return (
        <div className="flex-1 bg-[#F4F6F8] text-[#202223] flex flex-col min-h-full font-sans">
            <div className="px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <MessageSquare size={22} className="text-gray-600" />
                    <h1 className="text-xl font-bold">Contact Messages</h1>
                </div>
                <button onClick={fetchMessages} className="text-sm font-medium text-[#005BD3] hover:underline">
                    Refresh
                </button>
            </div>

            <div className="flex-1 px-8 pb-8">
                <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                    {isLoading ? (
                        <div className="p-8 text-center text-gray-500">Loading messages...</div>
                    ) : messages.length === 0 ? (
                        <div className="p-12 text-center text-gray-500 flex flex-col items-center">
                            <MessageSquare size={36} className="mb-3 text-gray-300" />
                            <p className="font-medium text-[#202223]">No messages yet</p>
                            <p className="text-sm mt-1">When customers contact you, their messages will appear here.</p>
                        </div>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-200 bg-gray-50/50">
                                    <th className="py-3 px-4 font-semibold text-sm text-gray-700 w-1/4">Customer</th>
                                    <th className="py-3 px-4 font-semibold text-sm text-gray-700 w-1/6">Subject</th>
                                    <th className="py-3 px-4 font-semibold text-sm text-gray-700 w-1/3">Message</th>
                                    <th className="py-3 px-4 font-semibold text-sm text-gray-700 w-[100px]">Date</th>
                                    <th className="py-3 px-4 font-semibold text-sm text-gray-700 text-right w-[100px]">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {messages.map(msg => (
                                    <tr key={msg.id} className={cn("border-b border-gray-100 hover:bg-gray-50/30 transition-colors", msg.status === 'new' ? 'bg-blue-50/20' : '')}>
                                        <td className="py-4 px-4 align-top">
                                            <div className="flex items-center gap-2 mb-1">
                                                {msg.status === 'new' && <span className="w-2 h-2 rounded-full bg-blue-600"></span>}
                                                <p className={cn("text-sm", msg.status === 'new' ? "font-bold" : "font-medium")}>
                                                    {msg.first_name} {msg.last_name}
                                                </p>
                                            </div>
                                            <p className="text-xs text-gray-500">{msg.email}</p>
                                        </td>
                                        <td className="py-4 px-4 align-top">
                                            <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded capitalize">
                                                {msg.subject}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 align-top">
                                            <p className="text-sm text-gray-700 whitespace-pre-wrap">
                                                {msg.message.length > 60 ? `${msg.message.substring(0, 60)}...` : msg.message}
                                            </p>
                                        </td>
                                        <td className="py-4 px-4 align-top">
                                            <p className="text-xs text-gray-500">{new Date(msg.created_at).toLocaleDateString()}</p>
                                        </td>
                                        <td className="py-4 px-4 align-top text-right space-y-2 flex flex-col items-end">
                                            <button onClick={() => handleViewMessage(msg)} className="text-xs font-medium text-gray-700 hover:text-black hover:underline">View</button>
                                            {msg.status === 'new' && (
                                                <button onClick={() => markAsRead(msg.id, msg.status)} className="text-xs font-medium text-blue-600 hover:underline">Mark Read</button>
                                            )}
                                            <button onClick={() => deleteMessage(msg.id)} className="text-xs font-medium text-red-600 hover:underline">Delete</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* View Message Modal */}
            {selectedMessage && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
                        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gray-50/50">
                            <h2 className="text-lg font-bold text-[#202223]">Message Details</h2>
                            <button onClick={() => setSelectedMessage(null)} className="text-gray-400 hover:text-gray-600 p-1">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto flex-1 space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">From</p>
                                    <p className="font-semibold text-[#202223]">{selectedMessage.first_name} {selectedMessage.last_name}</p>
                                    <a href={`mailto:${selectedMessage.email}`} className="text-sm text-[#005BD3] hover:underline">{selectedMessage.email}</a>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Date Received</p>
                                    <p className="text-sm text-[#202223]">{new Date(selectedMessage.created_at).toLocaleString()}</p>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 pt-4">
                                <span className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded capitalize mb-2">
                                    {selectedMessage.subject}
                                </span>
                                <div className="bg-gray-50 p-4 rounded-lg mt-2">
                                    <p className="text-sm text-[#202223] whitespace-pre-wrap leading-relaxed">
                                        {selectedMessage.message}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end gap-3">
                            <button
                                onClick={() => {
                                    deleteMessage(selectedMessage.id);
                                    setSelectedMessage(null);
                                }}
                                className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 border border-transparent rounded-lg transition-colors"
                            >
                                Delete
                            </button>
                            <button
                                onClick={() => setSelectedMessage(null)}
                                className="px-4 py-2 text-sm font-medium text-white bg-[#303030] hover:bg-[#1a1a1a] rounded-lg shadow-sm transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function ContentView() {
    return (
        <div className="flex-1 bg-[#F4F6F8] text-[#202223] flex flex-col min-h-full font-sans">
            <div className="px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <ContentIcon size={22} className="text-gray-600" />
                    <h1 className="text-xl font-bold">Content</h1>
                </div>
            </div>
            <div className="flex-1 p-8">
                <EmptyState
                    icon={
                        <div className="w-20 h-20 rounded-2xl bg-[#F4F6F8] border border-gray-200 flex items-center justify-center text-gray-500">
                            <ContentIcon size={36} />
                        </div>
                    }
                    title="Manage your store's content"
                    description="Create and manage blog posts, pages, and metafields to tell your brand story."
                    actionText="Create content"
                />
            </div>
        </div>
    );
}

function MarketsView() {
    return (
        <div className="flex-1 bg-[#F4F6F8] text-[#202223] flex flex-col min-h-full font-sans">
            <div className="px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Globe size={22} className="text-gray-600" />
                    <h1 className="text-xl font-bold">Markets</h1>
                </div>
            </div>
            <div className="flex-1 p-8">
                <EmptyState
                    icon={
                        <div className="w-20 h-20 rounded-2xl bg-[#F4F6F8] border border-gray-200 flex items-center justify-center text-gray-500">
                            <Globe size={36} />
                        </div>
                    }
                    title="Sell to multiple countries"
                    description="Manage different currencies, languages, and pricing to optimize your store for international buyers."
                    actionText="Add market"
                />
            </div>
        </div>
    );
}

function AnalyticsView() {
    return (
        <div className="flex-1 bg-[#F4F6F8] text-[#202223] flex flex-col min-h-full font-sans">
            <div className="px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <BarChart2 size={22} className="text-gray-600" />
                    <h1 className="text-xl font-bold">Analytics</h1>
                </div>
            </div>
            <div className="flex-1 p-8">
                <EmptyState
                    icon={
                        <div className="w-20 h-20 rounded-2xl bg-[#F4F6F8] border border-gray-200 flex items-center justify-center text-gray-500">
                            <BarChart2 size={36} />
                        </div>
                    }
                    title="Understand your store's performance"
                    description="Review metrics and reports for your traffic, sales, and marketing campaigns to make informed decisions."
                    actionText="View reports"
                />
            </div>
        </div>
    );
}

export default function Admin() {
    const { isAuthenticated, logout, setAuth } = useAuthStore();
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    // Initialize Supabase Auth Session
    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setAuth(session);
        });

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setAuth(session);
        });

        return () => subscription.unsubscribe();
    }, [setAuth]);

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
            {/* Admin Header */}
            <header className="h-16 border-b border-white/10 bg-white/5 flex items-center px-4 md:px-6 justify-between shrink-0 relative z-40">
                <div className="flex items-center gap-3">
                    {isAuthenticated && (
                        <button
                            className="md:hidden text-muted hover:text-white transition-colors p-1"
                            onClick={() => setIsMobileSidebarOpen(true)}
                        >
                            <Menu size={24} />
                        </button>
                    )}
                    <div className="font-serif text-lg md:text-xl tracking-widest uppercase">LALA Admin</div>
                </div>
                <div className="flex items-center gap-4">
                    <Link to="/" className="text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors mr-2 md:mr-4 hidden sm:block">
                        View Store
                    </Link>
                    {isAuthenticated && (
                        <button onClick={logout} className="sm:hidden text-xs uppercase tracking-widest text-red-400 hover:text-red-300 transition-colors mr-2">
                            Exit
                        </button>
                    )}
                    <div className="w-8 h-8 rounded-full bg-accent text-background flex items-center justify-center text-sm font-bold uppercase">
                        A
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden relative">
                {isAuthenticated && <AdminSidebar isOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)} />}
                <main className="flex-1 overflow-y-auto bg-black/20 flex flex-col w-full">
                    {!isAuthenticated ? (
                        <LoginView />
                    ) : (
                        <Routes>
                            <Route index element={<ProductsListView />} />
                            <Route path="products" element={<ProductsListView />} />
                            <Route path="products/new" element={<ProductUploadView />} />
                            <Route path="orders/*" element={<OrdersView />} />
                            <Route path="customers/*" element={<CustomersView />} />
                            <Route path="marketing/*" element={<MarketingView />} />
                            <Route path="dashboard" element={<DashboardView />} />
                            <Route path="discounts/*" element={<DiscountsView />} />
                            <Route path="messages/*" element={<MessagesView />} />
                            <Route path="content/*" element={<ContentView />} />
                            <Route path="markets/*" element={<MarketsView />} />
                            <Route path="analytics/*" element={<AnalyticsView />} />
                            <Route path="*" element={<div className="p-8"><EmptyState icon={<div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center"><Package className="text-gray-400" size={32} /></div>} title="Page not found" description="The page you are looking for doesn't exist or is currently under construction." /></div>} />
                        </Routes>
                    )}
                </main>
            </div>
        </div>
    );
}
