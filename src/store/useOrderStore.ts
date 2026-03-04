import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import type { CartItem } from './useCartStore';

export interface Order {
    id: string; // The UUID from supabase, or order number
    customerName: string;
    email: string;
    date: string;
    total: number;
    items: CartItem[];
    status: 'Processing' | 'Shipped' | 'Delivered' | 'pending' | 'processing' | 'completed' | 'cancelled';
}

interface OrderState {
    orders: Order[];
    isLoading: boolean;
    error: string | null;
    addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>, metadata: any) => Promise<string>;
    fetchOrders: () => Promise<void>;
    getAllOrders: () => Order[];
    updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
    trackOrder: (orderId: string, email: string) => Promise<Order | null>;
}

export const useOrderStore = create<OrderState>()((set, get) => ({
    orders: [],
    isLoading: false,
    error: null,

    fetchOrders: async () => {
        set({ isLoading: true, error: null });
        try {
            // Using a join query to get orders and their items
            const { data: dbOrders, error } = await supabase
                .from('orders')
                .select(`
                    id, 
                    created_at, 
                    status, 
                    total_amount, 
                    customer_email, 
                    shipping_address,
                    order_items (
                        id,
                        quantity,
                        price_at_time,
                        products (
                            id,
                            name,
                            brand,
                            images
                        )
                    )
                `)
                .order('created_at', { ascending: false });

            if (error) throw error;

            if (dbOrders) {
                const mappedOrders: Order[] = dbOrders.map(o => ({
                    id: o.id,
                    customerName: o.shipping_address?.firstName ? `${o.shipping_address.firstName} ${o.shipping_address.lastName}` : 'Customer',
                    email: o.customer_email,
                    date: new Date(o.created_at).toISOString().split('T')[0],
                    total: o.total_amount,
                    status: o.status,
                    items: o.order_items.map((item: any) => ({
                        id: item.products?.id,
                        name: item.products?.name || 'Unknown Product',
                        brand: item.products?.brand || '',
                        price: item.price_at_time,
                        handle: '',
                        image: item.products?.images?.[0] || '',
                        quantity: item.quantity
                    }))
                }));

                set({ orders: mappedOrders, isLoading: false });
            }
        } catch (error: any) {
            console.error('Error fetching orders:', error);
            set({ error: error.message, isLoading: false });
        }
    },

    addOrder: async (orderData, metadata) => {
        try {
            // Generate a customized 7-digit order ID starting with '0'
            const customOrderId = '0' + Math.floor(100000 + Math.random() * 900000).toString();

            // 1. Insert into orders table
            const { data: orderResponse, error: orderError } = await supabase
                .from('orders')
                .insert([{
                    id: customOrderId,
                    total_amount: orderData.total,
                    customer_email: orderData.email,
                    shipping_address: metadata.shippingAddress || {},
                    customer_phone: metadata.phone || '',
                    status: 'processing'
                }])
                .select()
                .single();

            if (orderError) throw orderError;

            const orderId = orderResponse.id;

            // 2. Insert order items
            const orderItemsPayload = orderData.items.map(item => ({
                order_id: orderId,
                product_id: item.id,
                quantity: item.quantity,
                price_at_time: item.price
            }));

            const { error: itemsError } = await supabase
                .from('order_items')
                .insert(orderItemsPayload);

            if (itemsError) throw itemsError;

            // Optimistically update frontend state
            const newOrder: Order = {
                ...orderData,
                id: orderId,
                date: new Date().toISOString().split('T')[0],
                status: 'processing',
            };

            set((state) => ({
                orders: [newOrder, ...state.orders]
            }));

            return orderId;

        } catch (error) {
            console.error("Failed to add order to Supabase", error);
            throw error; // Rethrow so checkout UI can catch
        }
    },

    getAllOrders: () => get().orders,

    updateOrderStatus: async (orderId, status) => {
        try {
            const { error } = await supabase
                .from('orders')
                .update({ status })
                .eq('id', orderId);

            if (error) throw error;

            set((state) => {
                // Also update selected order if we were storing it in global state, 
                // but since it's local state in Admin.tsx we update the main list
                return {
                    orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o)
                };
            });
        } catch (error: any) {
            console.error('Error updating order status:', error);
            throw error;
        }
    },

    trackOrder: async (orderId, email) => {
        try {
            const { data, error } = await supabase
                .from('orders')
                .select(`
                    id, 
                    created_at, 
                    status, 
                    total_amount, 
                    customer_email, 
                    shipping_address,
                    order_items (
                        id,
                        quantity,
                        price_at_time,
                        products (
                            id,
                            name,
                            brand,
                            images
                        )
                    )
                `)
                .eq('id', orderId)
                .eq('customer_email', email)
                .single();

            if (error || !data) return null;

            return {
                id: data.id,
                customerName: data.shipping_address?.firstName ? `${data.shipping_address.firstName} ${data.shipping_address.lastName}` : 'Customer',
                email: data.customer_email,
                date: new Date(data.created_at).toISOString().split('T')[0],
                total: data.total_amount,
                status: data.status,
                items: data.order_items.map((item: any) => ({
                    id: item.products?.id,
                    name: item.products?.name || 'Unknown Product',
                    brand: item.products?.brand || '',
                    price: item.price_at_time,
                    handle: '',
                    image: item.products?.images?.[0] || '',
                    quantity: item.quantity
                }))
            };
        } catch (error) {
            console.error('Error tracking order:', error);
            return null;
        }
    }
}));
