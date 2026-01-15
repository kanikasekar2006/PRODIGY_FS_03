const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected for Seed'))
    .catch(err => console.log(err));

const products = [
    {
        name: 'Premium Leather Bag',
        description: 'Handcrafted leather bag with premium finish.',
        price: 120,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=500&q=60',
        stock: 10
    },
    {
        name: 'Wireless Noise Cancelling Headphones',
        description: 'Experience silence with our top-tier noise cancelling technology.',
        price: 250,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=60',
        stock: 20
    },
    {
        name: 'Minimalist Wrist Watch',
        description: 'Elegant design for the modern professional.',
        price: 85,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=500&q=60',
        stock: 15
    },
    {
        name: 'Smart Speaker',
        description: 'Voice controlled smart speaker with high fidelity sound.',
        price: 99,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&w=500&q=60',
        stock: 25
    },
    {
        name: 'Ceramic Vase',
        description: 'Beautifully crafted ceramic vase for home decor.',
        price: 45,
        category: 'Home',
        image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=500&q=60',
        stock: 8
    },
    {
        name: 'Mechanical Keyboard',
        description: 'High-performance mechanical keyboard with RGB lighting.',
        price: 150,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=500&q=60',
        stock: 12
    },
    {
        name: 'Designer Sunglasses',
        description: 'Protect your eyes in style with these premium sunglasses.',
        price: 180,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=60',
        stock: 30
    },
    {
        name: 'Modern Coffee Table',
        description: 'Sleek and sturdy coffee table for your living room.',
        price: 220,
        category: 'Home',
        image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=500&q=60',
        stock: 5
    },
    {
        name: 'Fitness Tracker',
        description: 'Track your health and fitness goals with precision.',
        price: 60,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=500&q=60',
        stock: 40
    },
    {
        name: 'Leather Wallet',
        description: 'slim and durable leather wallet.',
        price: 40,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=500&q=60',
        stock: 50
    },
    {
        name: 'Indoor Potted Plant',
        description: 'Add some greenery to your space with this easy-care plant.',
        price: 25,
        category: 'Home',
        image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=500&q=60',
        stock: 30
    },
    {
        name: 'Bluetooth Earbuds',
        description: 'Compact and powerful wireless earbuds.',
        price: 80,
        category: 'Electronics',
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=60',
        stock: 35
    },
    {
        name: 'Abstract Wall Art',
        description: 'Add a touch of creativity to your walls.',
        price: 110,
        category: 'Home',
        image: 'https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&w=500&q=60',
        stock: 7
    },
    {
        name: 'Running Shoes',
        description: 'Lightweight and comfortable shoes for your daily run.',
        price: 95,
        category: 'Accessories',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=60',
        stock: 25
    },
    {
        name: 'Scented Candle',
        description: 'Relaxing lavender scented candle.',
        price: 20,
        category: 'Home',
        image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=500&q=60',
        stock: 60
    }
];

const seedDB = async () => {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Database Seeded!');
    mongoose.connection.close();
};

seedDB();
