import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Collection from '../models/Collection.js';
import Banner from '../models/Banner.js';
import FAQ from '../models/FAQ.js';

dotenv.config();

const products = [
  {
    slug: 'elegant-silver-ring-01',
    title: 'Elegant Silver Solitaire Ring',
    subtitle: '925 Sterling Silver',
    description: 'A timeless solitaire ring crafted in 925 sterling silver. Perfect for daily wear or special occasions.',
    category: 'rings',
    collections: ['minimal-daily', 'trending-now'],
    price: 1299,
    mrp: 1999,
    discountPercent: 35,
    rating: 4.5,
    reviewsCount: 128,
    images: ['/images/products/ring-01-1.jpg', '/images/products/ring-01-2.jpg'],
    options: {
      size: ['Small', 'Medium', 'Large'],
      finish: ['silver', 'gold', 'rose'],
    },
    stock: 25,
    badges: ['bestseller'],
  },
  {
    slug: 'vintage-gold-ring-02',
    title: 'Vintage Gold Plated Ring',
    subtitle: 'Classic Design',
    description: 'A vintage-inspired ring with intricate detailing. Gold-plated for lasting shine.',
    category: 'rings',
    collections: ['office-chic'],
    price: 1599,
    mrp: 2499,
    discountPercent: 36,
    rating: 4.3,
    reviewsCount: 89,
    images: ['/images/products/ring-02-1.jpg', '/images/products/ring-02-2.jpg'],
    options: {
      size: ['Small', 'Medium', 'Large'],
      finish: ['gold', 'rose'],
    },
    stock: 18,
    badges: ['new'],
  },
  {
    slug: 'pearl-stud-earrings-01',
    title: 'Pearl Stud Earrings',
    subtitle: 'Classic Elegance',
    description: 'Timeless pearl stud earrings that add sophistication to any outfit.',
    category: 'earrings',
    collections: ['minimal-daily', 'office-chic'],
    price: 899,
    mrp: 1499,
    discountPercent: 40,
    rating: 4.7,
    reviewsCount: 256,
    images: ['/images/products/earrings-01-1.jpg', '/images/products/earrings-01-2.jpg'],
    options: {
      finish: ['silver', 'gold'],
    },
    stock: 42,
    badges: ['bestseller', 'trending'],
  },
];

const categories = [
  {
    slug: 'rings',
    name: 'Rings',
    description: 'Elegant rings for every occasion',
    image: '/images/categories/rings.jpg',
    parentId: null,
  },
  {
    slug: 'earrings',
    name: 'Earrings',
    description: 'Beautiful earrings to complement your style',
    image: '/images/categories/earrings.jpg',
    parentId: null,
  },
  {
    slug: 'necklaces',
    name: 'Necklaces',
    description: 'Stunning necklaces and pendants',
    image: '/images/categories/necklaces.jpg',
    parentId: null,
  },
];

const collections = [
  {
    slug: 'minimal-daily',
    name: 'Minimal Daily',
    description: 'Subtle elegance for everyday wear',
    image: '/images/collections/minimal-daily.jpg',
    products: [],
  },
  {
    slug: 'office-chic',
    name: 'Office Chic',
    description: 'Professional pieces for the modern workplace',
    image: '/images/collections/office-chic.jpg',
    products: [],
  },
];

const banners = [
  {
    title: 'New Collection Arrived',
    subtitle: 'Discover our latest designs',
    image: '/images/banners/banner-1.jpg',
    link: '/collections/trending-now',
    cta: 'Shop Now',
    isActive: true,
    order: 1,
  },
  {
    title: 'Festival Sale',
    subtitle: 'Up to 50% Off on Selected Items',
    image: '/images/banners/banner-2.jpg',
    link: '/collections/budget-friendly',
    cta: 'Explore Deals',
    isActive: true,
    order: 2,
  },
];

const faqs = [
  {
    question: 'What materials are used in your jewelry?',
    answer: 'We use 925 sterling silver, gold-plated, and rose-plated materials. All our jewelry is hypoallergenic and tarnish-resistant.',
    category: 'general',
  },
  {
    question: 'Do you offer international shipping?',
    answer: 'Currently, we ship within India. International shipping options will be available soon.',
    category: 'shipping',
  },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/givadb');
    console.log('MongoDB Connected');

    // Clear existing data
    await Product.deleteMany({});
    await Category.deleteMany({});
    await Collection.deleteMany({});
    await Banner.deleteMany({});
    await FAQ.deleteMany({});

    // Insert categories first
    const createdCategories = await Category.insertMany(categories);
    console.log('Categories seeded');

    // Insert collections
    const createdCollections = await Collection.insertMany(collections);
    console.log('Collections seeded');

    // Insert products
    const createdProducts = await Product.insertMany(products);
    console.log('Products seeded');

    // Insert banners
    await Banner.insertMany(banners);
    console.log('Banners seeded');

    // Insert FAQs
    await FAQ.insertMany(faqs);
    console.log('FAQs seeded');

    console.log('Data seeded successfully');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();

