import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

// Load environment variables from .env
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: resolve(__dirname, '../.env') });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceRoleKey) {
    console.error("Missing Supabase URL or Service Role Key in .env");
    process.exit(1);
}

// Initialize Supabase admin client (bypasses RLS)
const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

// --- Copy of the MOCK_PRODUCTS from src/data/mockData.ts for migration ---
const MOCK_WATCHES_IMAGES = [
    'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1588102375836-8aed5e824eb9?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80',
];
const MOCK_SUNGLASSES_IMAGES = [
    'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&q=80',
];
const MOCK_JEWELRY_IMAGES = [
    'https://images.unsplash.com/photo-1599643478524-fb66f7d08316?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&q=80',
];

const MOCK_PRODUCTS = [
    {
        id: 'w-1',
        handle: 'rolex-submariner-date',
        name: 'Submariner Date',
        brand: 'Rolex',
        price: 15400,
        description: 'The Oyster Perpetual Submariner Date in Oystersteel with a Cerachrom bezel insert in black ceramic and a black dial with large luminescent hour markers.',
        category: 'watches',
        images: [MOCK_WATCHES_IMAGES[0], MOCK_WATCHES_IMAGES[1]],
        features: ['41mm Case', 'Oystersteel', 'Waterproof to 300m', 'Calibre 3235'],
        in_stock: true,
        is_best_seller: true,
    },
    {
        id: 'w-2',
        handle: 'rado-captain-cook',
        name: 'Captain Cook High-Tech Ceramic',
        brand: 'Rado',
        price: 3800,
        description: 'A matte black high-tech ceramic case and bracelet, combined with a black dial and a rose gold coloured bezel for an imposing, bold look.',
        category: 'watches',
        images: [MOCK_WATCHES_IMAGES[1], MOCK_WATCHES_IMAGES[2]],
        features: ['43mm High-Tech Ceramic', 'Sapphire Crystal', 'Automatic Movement', '80h Power Reserve'],
        in_stock: true,
        is_new: true,
    },
    {
        id: 'w-3',
        handle: 'patek-nautilus',
        name: 'Nautilus 5711',
        brand: 'Patek Philippe',
        price: 135000,
        description: 'With the rounded octagonal shape of its bezel, the ingenious porthole construction of its case, and its horizontally embossed dial, the Nautilus has epitomized the elegant sports watch since 1976.',
        category: 'watches',
        images: [MOCK_WATCHES_IMAGES[2], MOCK_WATCHES_IMAGES[3]],
        features: ['40mm Steel', 'Sapphire-crystal back', 'Water-resistant to 120m', 'Self-winding'],
        in_stock: false,
        is_best_seller: true,
    },
    {
        id: 's-1',
        handle: 'ray-ban-wayfarer-classic',
        name: 'Wayfarer Classic',
        brand: 'Ray-Ban',
        price: 210,
        description: 'Ray-Ban Original Wayfarer Classics are the most recognizable style in the history of sunglasses.',
        category: 'sunglasses',
        images: [MOCK_SUNGLASSES_IMAGES[0], MOCK_SUNGLASSES_IMAGES[1]],
        features: ['Classic G-15 Lenses', 'Acetate Frame', '100% UV Protection'],
        in_stock: true,
        is_best_seller: true,
    },
    {
        id: 's-2',
        handle: 'gucci-aviator-metal',
        name: 'Aviator Metal Sunglasses',
        brand: 'Gucci',
        price: 540,
        description: 'Crafted from gold-toned metal, these aviator sunglasses are defined by a distinct double bridge. The House Web adds a subtle logo touch.',
        category: 'sunglasses',
        images: [MOCK_SUNGLASSES_IMAGES[1], MOCK_SUNGLASSES_IMAGES[2]],
        features: ['Gold Metal Frame', 'Grey Lens', '100% UVA/UVB protection'],
        in_stock: true,
    },
    {
        id: 's-3',
        handle: 'tom-ford-steve',
        name: 'Steve Sunglasses',
        brand: 'Tom Ford',
        price: 495,
        description: 'Soft squared vintage acetate style with the classic metal T logo decoration on the tubular temples.',
        category: 'sunglasses',
        images: [MOCK_SUNGLASSES_IMAGES[2], MOCK_SUNGLASSES_IMAGES[3]],
        features: ['Shiny Black Acetate', 'Blue Block Lenses', 'Made in Italy'],
        in_stock: true,
        is_new: true,
        is_best_seller: true,
    },
    {
        id: 'w-4',
        handle: 'omega-speedmaster',
        name: 'Speedmaster Moonwatch',
        brand: 'Omega',
        price: 7000,
        description: 'The Speedmaster Moonwatch is one of the world’s most iconic timepieces.',
        category: 'watches',
        images: [MOCK_WATCHES_IMAGES[3], MOCK_WATCHES_IMAGES[0]],
        features: ['42mm Steel', 'Chronograph', 'Manual-winding'],
        in_stock: true,
        is_new: true,
    },
    {
        id: 'j-1',
        handle: 'cartier-love-bracelet',
        name: 'LOVE Bracelet',
        brand: 'Cartier',
        price: 7350,
        description: 'Born in New York in the 1970s, the LOVE jewelry collection serves to seal love that transgresses convention.',
        category: 'jewelry',
        images: [MOCK_JEWELRY_IMAGES[0], MOCK_JEWELRY_IMAGES[1]],
        features: ['18K Yellow Gold', 'Width: 6.1mm', 'Original Screwdriver included'],
        in_stock: true,
        is_best_seller: true,
    },
    {
        id: 'j-2',
        handle: 'tiffany-victoria-necklace',
        name: 'Victoria Diamond Necklace',
        brand: 'Tiffany & Co.',
        price: 15500,
        description: 'Inspired by the fire and radiance of our superlative diamonds, Tiffany Victoria uses a unique combination of cuts for a distinctly romantic sensibility.',
        category: 'jewelry',
        images: [MOCK_JEWELRY_IMAGES[2], MOCK_JEWELRY_IMAGES[3]],
        features: ['Platinum with Diamonds', 'Marquise Diamonds', '16" Chain'],
        in_stock: true,
        is_new: true,
    }
];

async function seedDatabase() {
    console.log('Seeding products to Supabase...');

    // Clean products table first for a fresh seed
    // (Safe to do using the service role)
    const { error: deleteError } = await supabase.from('products').delete().neq('id', '0');
    if (deleteError) {
        console.error('Failed to clear table:', deleteError);
    }

    // Insert mock products sequentially or in bulk
    const { data, error } = await supabase.from('products').insert(MOCK_PRODUCTS);

    if (error) {
        console.error('Error inserting products:', error);
        process.exit(1);
    } else {
        console.log('Successfully seeded mock products to the Supabase database!');
        process.exit(0);
    }
}

seedDatabase();
