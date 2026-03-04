import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import type { Product } from '../data/mockData'; // we will still use the interface

interface ProductState {
    products: Product[];
    isLoading: boolean;
    error: string | null;
    fetchProducts: () => Promise<void>;
    addProduct: (product: Omit<Product, 'id' | 'handle' | 'inStock'>) => Promise<void>;
    updateProductPrice: (id: string, newPrice: number, compareAtPrice?: number) => Promise<void>;
    getAllProducts: () => Product[];
    getProductByHandle: (handle: string) => Product | undefined;
    getProductsByCategory: (category: string) => Product[];
}

// Convert snake_case db rows back to camelCase frontend models
function mapDatabaseToProduct(row: any): Product {
    return {
        id: row.id,
        handle: row.handle,
        name: row.name,
        brand: row.brand,
        price: row.price,
        compareAtPrice: row.compare_at_price,
        description: row.description,
        category: row.category as any,
        images: row.images,
        features: row.features,
        inStock: row.in_stock,
        isNew: row.is_new,
        isBestSeller: row.is_best_seller,
    };
}

export const useProductStore = create<ProductState>()((set, get) => ({
    products: [],
    isLoading: false,
    error: null,

    fetchProducts: async () => {
        set({ isLoading: true, error: null });
        try {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;

            if (data) {
                const mappedProducts = data.map(mapDatabaseToProduct);
                set({ products: mappedProducts, isLoading: false });
            }
        } catch (error: any) {
            console.error('Error fetching products:', error);
            set({ error: error.message, isLoading: false });
        }
    },

    addProduct: async (productData) => {
        const handle = productData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const dbProduct = {
            id: `p-${Date.now()}`,
            handle,
            name: productData.name,
            brand: productData.brand,
            price: productData.price,
            compare_at_price: productData.compareAtPrice,
            description: productData.description,
            category: productData.category,
            images: productData.images,
            features: productData.features,
            in_stock: true,
            is_new: productData.isNew || false,
            is_best_seller: productData.isBestSeller || false,
        };

        try {
            const { error } = await supabase.from('products').insert([dbProduct]);
            if (error) throw error;

            // Re-fetch to guarantee sync, or optimistically update:
            const newMapped = mapDatabaseToProduct(dbProduct);
            set((state) => ({ products: [newMapped, ...state.products] }));
        } catch (error) {
            console.error("Failed to add product", error);
        }
    },

    updateProductPrice: async (id, newPrice, compareAtPrice) => {
        try {
            const updatePayload = compareAtPrice === undefined
                ? { price: newPrice, compare_at_price: null }
                : { price: newPrice, compare_at_price: compareAtPrice };

            const { error } = await supabase
                .from('products')
                .update(updatePayload)
                .eq('id', id);

            if (error) throw error;

            set((state) => ({
                products: state.products.map(p =>
                    p.id === id
                        ? { ...p, price: newPrice, compareAtPrice: compareAtPrice }
                        : p
                )
            }));
        } catch (error) {
            console.error("Failed to update product price", error);
            throw error; // Rethrow so UI can handle and alert the user
        }
    },

    getAllProducts: () => get().products,

    getProductByHandle: (handle) => {
        return get().products.find(p => p.handle === handle);
    },

    getProductsByCategory: (category) => {
        return get().products.filter(p => p.category === category);
    }
}));
