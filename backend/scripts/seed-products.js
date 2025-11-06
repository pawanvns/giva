/**
 * Seed Products with Images
 * Populates MongoDB database with products and their image paths
 * 
 * Usage: node scripts/seed-products.js
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Collection from '../models/Collection.js';
import Banner from '../models/Banner.js';
import FAQ from '../models/FAQ.js';

dotenv.config();

const products = [
  // Rings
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
    slug: 'minimalist-silver-ring-03',
    title: 'Minimalist Silver Band Ring',
    subtitle: '925 Sterling Silver',
    description: 'A simple yet elegant silver band ring. Perfect for stacking or wearing alone.',
    category: 'rings',
    collections: ['minimal-daily'],
    price: 899,
    mrp: 1499,
    discountPercent: 40,
    rating: 4.6,
    reviewsCount: 203,
    images: ['/images/products/ring-03-1.jpg'],
    options: {
      size: ['Small', 'Medium', 'Large'],
      finish: ['silver'],
    },
    stock: 32,
    badges: ['trending'],
  },
  {
    slug: 'rose-gold-ring-04',
    title: 'Rose Gold Plated Ring',
    subtitle: 'Delicate Design',
    description: 'A delicate rose gold plated ring with subtle patterns. Adds a touch of elegance.',
    category: 'rings',
    collections: ['trending-now'],
    price: 1199,
    mrp: 1799,
    discountPercent: 33,
    rating: 4.4,
    reviewsCount: 156,
    images: ['/images/products/ring-04-1.jpg'],
    options: {
      size: ['Small', 'Medium', 'Large'],
      finish: ['rose'],
    },
    stock: 22,
    badges: [],
  },
  {
    slug: 'diamond-solitaire-ring-05',
    title: 'Diamond Solitaire Ring',
    subtitle: '925 Silver with Zircon',
    description: 'A stunning solitaire ring featuring a brilliant zircon stone in a classic setting.',
    category: 'rings',
    collections: ['wedding'],
    price: 2499,
    mrp: 3999,
    discountPercent: 38,
    rating: 4.8,
    reviewsCount: 287,
    images: ['/images/products/ring-05-1.jpg', '/images/products/ring-05-2.jpg'],
    options: {
      size: ['Small', 'Medium', 'Large'],
      finish: ['silver', 'gold'],
    },
    stock: 15,
    badges: ['bestseller', 'limited'],
  },
  
  // Earrings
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
  {
    slug: 'hoop-earrings-gold-02',
    title: 'Gold Hoop Earrings',
    subtitle: 'Medium Size',
    description: 'Versatile gold-plated hoop earrings perfect for any occasion.',
    category: 'earrings',
    collections: ['trending-now'],
    price: 1199,
    mrp: 1799,
    discountPercent: 33,
    rating: 4.4,
    reviewsCount: 167,
    images: ['/images/products/earrings-02-1.jpg'],
    options: {
      finish: ['gold', 'rose'],
    },
    stock: 30,
    badges: ['trending'],
  },
  {
    slug: 'drop-earrings-silver-03',
    title: 'Silver Drop Earrings',
    subtitle: 'Elegant Design',
    description: 'Beautiful silver drop earrings with intricate detailing. Perfect for special occasions.',
    category: 'earrings',
    collections: ['office-chic', 'wedding'],
    price: 1499,
    mrp: 2299,
    discountPercent: 35,
    rating: 4.5,
    reviewsCount: 198,
    images: ['/images/products/earrings-03-1.jpg'],
    options: {
      finish: ['silver'],
    },
    stock: 28,
    badges: ['new'],
  },
  {
    slug: 'zircon-stud-earrings-04',
    title: 'Zircon Stud Earrings',
    subtitle: '925 Silver',
    description: 'Sparkling zircon stud earrings in sterling silver. Adds glamour to any look.',
    category: 'earrings',
    collections: ['minimal-daily'],
    price: 1099,
    mrp: 1699,
    discountPercent: 35,
    rating: 4.6,
    reviewsCount: 224,
    images: ['/images/products/earrings-04-1.jpg', '/images/products/earrings-04-2.jpg'],
    options: {
      finish: ['silver', 'gold'],
    },
    stock: 35,
    badges: ['bestseller'],
  },
  {
    slug: 'chandelier-earrings-05',
    title: 'Chandelier Earrings',
    subtitle: 'Dramatic Style',
    description: 'Stunning chandelier earrings that make a bold statement. Perfect for parties and events.',
    category: 'earrings',
    collections: ['trending-now'],
    price: 1999,
    mrp: 2999,
    discountPercent: 33,
    rating: 4.3,
    reviewsCount: 145,
    images: ['/images/products/earrings-05-1.jpg'],
    options: {
      finish: ['gold', 'rose'],
    },
    stock: 20,
    badges: [],
  },
  
  // Necklaces
  {
    slug: 'pendant-necklace-silver-01',
    title: 'Silver Pendant Necklace',
    subtitle: 'Minimalist Design',
    description: 'A delicate silver pendant necklace with a minimalist design. Perfect for everyday elegance.',
    category: 'necklaces',
    collections: ['minimal-daily'],
    price: 1499,
    mrp: 2299,
    discountPercent: 35,
    rating: 4.6,
    reviewsCount: 203,
    images: ['/images/products/necklace-01-1.jpg', '/images/products/necklace-01-2.jpg'],
    options: {
      finish: ['silver', 'gold'],
    },
    stock: 22,
    badges: ['bestseller'],
  },
  {
    slug: 'layered-necklace-gold-02',
    title: 'Layered Gold Necklace',
    subtitle: 'Statement Piece',
    description: 'A stunning layered necklace in gold-plated finish. Makes a bold statement.',
    category: 'necklaces',
    collections: ['office-chic', 'trending-now'],
    price: 2199,
    mrp: 3299,
    discountPercent: 33,
    rating: 4.5,
    reviewsCount: 145,
    images: ['/images/products/necklace-02-1.jpg'],
    options: {
      finish: ['gold', 'rose'],
    },
    stock: 15,
    badges: ['new'],
  },
  {
    slug: 'choker-necklace-silver-03',
    title: 'Silver Choker Necklace',
    subtitle: 'Modern Style',
    description: 'A contemporary silver choker necklace. Perfect for modern fashion enthusiasts.',
    category: 'necklaces',
    collections: ['trending-now'],
    price: 1299,
    mrp: 1999,
    discountPercent: 35,
    rating: 4.4,
    reviewsCount: 178,
    images: ['/images/products/necklace-03-1.jpg'],
    options: {
      finish: ['silver'],
    },
    stock: 25,
    badges: ['trending'],
  },
  {
    slug: 'pearl-necklace-04',
    title: 'Pearl Strand Necklace',
    subtitle: 'Classic Elegance',
    description: 'A timeless pearl strand necklace. Adds sophistication and elegance to any outfit.',
    category: 'necklaces',
    collections: ['wedding'],
    price: 2799,
    mrp: 4299,
    discountPercent: 35,
    rating: 4.7,
    reviewsCount: 234,
    images: ['/images/products/necklace-04-1.jpg', '/images/products/necklace-04-2.jpg'],
    options: {
      finish: ['silver', 'gold'],
    },
    stock: 18,
    badges: ['bestseller'],
  },
  {
    slug: 'pendant-chain-necklace-05',
    title: 'Pendant Chain Necklace',
    subtitle: '925 Silver',
    description: 'A beautiful chain necklace with an elegant pendant. Versatile and stylish.',
    category: 'necklaces',
    collections: ['minimal-daily', 'office-chic'],
    price: 1699,
    mrp: 2599,
    discountPercent: 35,
    rating: 4.5,
    reviewsCount: 189,
    images: ['/images/products/necklace-05-1.jpg'],
    options: {
      finish: ['silver', 'gold'],
    },
    stock: 20,
    badges: [],
  },
  
  // Bracelets
  {
    slug: 'charm-bracelet-silver-01',
    title: 'Silver Charm Bracelet',
    subtitle: 'Adjustable',
    description: 'A beautiful charm bracelet with adjustable length. Crafted in sterling silver.',
    category: 'bracelets',
    collections: ['minimal-daily'],
    price: 1799,
    mrp: 2699,
    discountPercent: 33,
    rating: 4.4,
    reviewsCount: 112,
    images: ['/images/products/bracelet-01-1.jpg', '/images/products/bracelet-01-2.jpg'],
    options: {
      size: ['Small', 'Medium', 'Large'],
      finish: ['silver'],
    },
    stock: 28,
    badges: [],
  },
  {
    slug: 'bangle-set-gold-02',
    title: 'Gold Bangle Set',
    subtitle: 'Set of 3',
    description: 'A set of three gold-plated bangles. Mix and match or wear together.',
    category: 'bracelets',
    collections: ['trending-now'],
    price: 2499,
    mrp: 3999,
    discountPercent: 38,
    rating: 4.6,
    reviewsCount: 198,
    images: ['/images/products/bracelet-02-1.jpg'],
    options: {
      finish: ['gold', 'rose'],
    },
    stock: 20,
    badges: ['bestseller'],
  },
  {
    slug: 'cuff-bracelet-silver-03',
    title: 'Silver Cuff Bracelet',
    subtitle: 'Bold Design',
    description: 'A statement silver cuff bracelet with modern geometric patterns.',
    category: 'bracelets',
    collections: ['office-chic'],
    price: 1999,
    mrp: 2999,
    discountPercent: 33,
    rating: 4.3,
    reviewsCount: 156,
    images: ['/images/products/bracelet-03-1.jpg'],
    options: {
      size: ['Medium', 'Large'],
      finish: ['silver'],
    },
    stock: 15,
    badges: ['new'],
  },
  {
    slug: 'tennis-bracelet-04',
    title: 'Tennis Bracelet',
    subtitle: '925 Silver with Zircon',
    description: 'A classic tennis bracelet featuring sparkling zircon stones in sterling silver.',
    category: 'bracelets',
    collections: ['wedding'],
    price: 3299,
    mrp: 4999,
    discountPercent: 34,
    rating: 4.7,
    reviewsCount: 267,
    images: ['/images/products/bracelet-04-1.jpg', '/images/products/bracelet-04-2.jpg'],
    options: {
      size: ['Small', 'Medium', 'Large'],
      finish: ['silver', 'gold'],
    },
    stock: 12,
    badges: ['bestseller', 'limited'],
  },
  {
    slug: 'chain-bracelet-gold-05',
    title: 'Gold Chain Bracelet',
    subtitle: 'Classic Style',
    description: 'A timeless gold-plated chain bracelet. Simple yet elegant.',
    category: 'bracelets',
    collections: ['minimal-daily'],
    price: 1399,
    mrp: 2099,
    discountPercent: 33,
    rating: 4.5,
    reviewsCount: 201,
    images: ['/images/products/bracelet-05-1.jpg'],
    options: {
      size: ['Small', 'Medium', 'Large'],
      finish: ['gold'],
    },
    stock: 30,
    badges: [],
  },
  
  // Men's Collection
  {
    slug: 'mens-signet-ring-01',
    title: 'Men\'s Signet Ring',
    subtitle: '925 Silver',
    description: 'A classic signet ring for men. Bold and masculine design in sterling silver.',
    category: 'mens',
    collections: ['mens-premium'],
    price: 1999,
    mrp: 2999,
    discountPercent: 33,
    rating: 4.5,
    reviewsCount: 87,
    images: ['/images/products/mens-ring-01-1.jpg'],
    options: {
      size: ['Medium', 'Large'],
      finish: ['silver', 'gold'],
    },
    stock: 12,
    badges: ['new'],
  },
  {
    slug: 'mens-chain-necklace-02',
    title: 'Men\'s Chain Necklace',
    subtitle: 'Gold Plated',
    description: 'A sophisticated chain necklace for men. Perfect for formal and casual wear.',
    category: 'mens',
    collections: ['mens-premium'],
    price: 2799,
    mrp: 4299,
    discountPercent: 35,
    rating: 4.7,
    reviewsCount: 134,
    images: ['/images/products/mens-necklace-01-1.jpg'],
    options: {
      size: ['Medium', 'Large'],
      finish: ['gold'],
    },
    stock: 18,
    badges: ['bestseller'],
  },
  {
    slug: 'mens-bracelet-03',
    title: 'Men\'s Leather Bracelet',
    subtitle: 'Silver Accents',
    description: 'A rugged leather bracelet with silver accents. Perfect for the modern gentleman.',
    category: 'mens',
    collections: ['mens-premium'],
    price: 1499,
    mrp: 2299,
    discountPercent: 35,
    rating: 4.4,
    reviewsCount: 98,
    images: ['/images/products/mens-bracelet-01-1.jpg'],
    options: {
      size: ['Medium', 'Large'],
      finish: ['silver'],
    },
    stock: 22,
    badges: [],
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
  {
    slug: 'bracelets',
    name: 'Bracelets',
    description: 'Charming bracelets and bangles',
    image: '/images/categories/bracelets.jpg',
    parentId: null,
  },
  {
    slug: 'mens',
    name: 'Men\'s Collection',
    description: 'Sophisticated jewelry for men',
    image: '/images/categories/mens.jpg',
    parentId: null,
  },
  {
    slug: 'gifts',
    name: 'Gifts',
    description: 'Perfect gifts for your loved ones',
    image: '/images/categories/gifts.jpg',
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
  {
    slug: 'wedding',
    name: 'Wedding Collection',
    description: 'Timeless pieces for your special day',
    image: '/images/collections/wedding.jpg',
    products: [],
  },
  {
    slug: 'trending-now',
    name: 'Trending Now',
    description: 'The most popular pieces this season',
    image: '/images/collections/trending-now.jpg',
    products: [],
  },
  {
    slug: 'mens-premium',
    name: 'Men\'s Premium',
    description: 'Sophisticated designs for the modern gentleman',
    image: '/images/collections/mens-premium.jpg',
    products: [],
  },
  {
    slug: 'budget-friendly',
    name: 'Under ₹1999',
    description: 'Beautiful jewelry that fits your budget',
    image: '/images/collections/budget-friendly.jpg',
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
  {
    title: 'Wedding Collection',
    subtitle: 'Make your special day unforgettable',
    image: '/images/banners/banner-3.jpg',
    link: '/collections/wedding',
    cta: 'View Collection',
    isActive: true,
    order: 3,
  },
  {
    title: 'Free Shipping',
    subtitle: 'On orders above ₹1999',
    image: '/images/banners/banner-4.jpg',
    link: '/',
    cta: 'Shop Now',
    isActive: true,
    order: 4,
  },
  {
    title: 'Men\'s Premium',
    subtitle: 'Sophisticated designs for the modern man',
    image: '/images/banners/banner-5.jpg',
    link: '/collections/mens-premium',
    cta: 'Explore',
    isActive: true,
    order: 5,
  },
];

const faqs = [
  {
    question: 'What materials are used in your jewelry?',
    answer: 'We use 925 sterling silver, gold-plated, and rose-plated materials. All our jewelry is hypoallergenic and tarnish-resistant.',
    category: 'general',
    order: 1,
  },
  {
    question: 'Do you offer international shipping?',
    answer: 'Currently, we ship within India. International shipping options will be available soon.',
    category: 'shipping',
    order: 2,
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy. Items must be unused and in original packaging. Please refer to our Returns & Exchanges page for details.',
    category: 'returns',
    order: 3,
  },
  {
    question: 'How do I care for my jewelry?',
    answer: 'Store your jewelry in a dry place, avoid contact with water and chemicals, and clean with a soft cloth. Detailed care instructions are provided with each purchase.',
    category: 'care',
    order: 4,
  },
  {
    question: 'What warranty do you provide?',
    answer: 'We offer a 6-month warranty against manufacturing defects. This covers issues like stone falling out or metal defects.',
    category: 'warranty',
    order: 5,
  },
  {
    question: 'How long does shipping take?',
    answer: 'Standard shipping takes 3-5 business days. Express shipping (2-3 days) is available for select pincodes. Delivery estimates are shown during checkout.',
    category: 'shipping',
    order: 6,
  },
  {
    question: 'Can I customize my jewelry?',
    answer: 'Currently, we offer standard sizes and designs. Customization options will be available in the future.',
    category: 'general',
    order: 7,
  },
  {
    question: 'Do you offer gift wrapping?',
    answer: 'Yes, we offer complimentary gift wrapping for all orders. You can add a gift message during checkout.',
    category: 'general',
    order: 8,
  },
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/givadb');
    console.log('✓ MongoDB Connected');

    // Clear existing data
    console.log('\n🗑️  Clearing existing data...');
    await Product.deleteMany({});
    await Category.deleteMany({});
    await Collection.deleteMany({});
    await Banner.deleteMany({});
    await FAQ.deleteMany({});

    // Insert categories first
    console.log('\n📁 Seeding categories...');
    const createdCategories = await Category.insertMany(categories);
    console.log(`✓ Created ${createdCategories.length} categories`);

    // Insert collections
    console.log('\n🎨 Seeding collections...');
    const createdCollections = await Collection.insertMany(collections);
    console.log(`✓ Created ${createdCollections.length} collections`);

    // Insert products
    console.log('\n📦 Seeding products...');
    const createdProducts = await Product.insertMany(products);
    console.log(`✓ Created ${createdProducts.length} products`);

    // Update collections with product IDs
    console.log('\n🔗 Linking products to collections...');
    for (const collection of createdCollections) {
      const matchingProducts = createdProducts.filter(p => 
        p.collections.includes(collection.slug)
      );
      collection.products = matchingProducts.map(p => p._id);
      await collection.save();
    }
    console.log('✓ Linked products to collections');

    // Insert banners
    console.log('\n🎬 Seeding banners...');
    await Banner.insertMany(banners);
    console.log(`✓ Created ${banners.length} banners`);

    // Insert FAQs
    console.log('\n❓ Seeding FAQs...');
    await FAQ.insertMany(faqs);
    console.log(`✓ Created ${faqs.length} FAQs`);

    console.log('\n✅ Database seeded successfully!');
    console.log(`\n📊 Summary:`);
    console.log(`   - ${createdCategories.length} Categories`);
    console.log(`   - ${createdCollections.length} Collections`);
    console.log(`   - ${createdProducts.length} Products`);
    console.log(`   - ${banners.length} Banners`);
    console.log(`   - ${faqs.length} FAQs`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedData();

