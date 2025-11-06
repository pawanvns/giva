/**
 * Automatic Image Downloader (with .env support)
 * Downloads royalty-free jewelry images from Unsplash API
 * 
 * Usage: 
 * 1. Create .env file with: UNSPLASH_ACCESS_KEY=your_key
 * 2. node scripts/download-images-with-dotenv.js
 */

import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';

// Load .env file
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY;
const BASE_URL = 'https://api.unsplash.com';
const IMAGES_DIR = path.join(__dirname, '..', 'public', 'images');

// Search terms for different categories
const SEARCH_TERMS = {
  products: {
    rings: ['silver ring', 'gold ring', 'jewelry ring', 'diamond ring'],
    earrings: ['silver earrings', 'gold earrings', 'stud earrings', 'hoop earrings'],
    necklaces: ['silver necklace', 'pendant necklace', 'chain necklace', 'choker necklace'],
    bracelets: ['silver bracelet', 'gold bracelet', 'charm bracelet', 'bangle'],
  },
  categories: {
    rings: 'jewelry rings collection',
    earrings: 'jewelry earrings collection',
    necklaces: 'jewelry necklaces collection',
    bracelets: 'jewelry bracelets collection',
    mens: 'mens jewelry',
    gifts: 'jewelry gift',
  },
  collections: {
    'minimal-daily': 'minimalist jewelry simple',
    'office-chic': 'professional jewelry elegant',
    'wedding': 'wedding jewelry bridal',
    'trending-now': 'trendy jewelry modern',
    'mens-premium': 'mens luxury jewelry',
    'budget-friendly': 'affordable jewelry',
  },
  banners: [
    'jewelry display elegant',
    'jewelry showcase luxury',
    'jewelry store beautiful',
    'jewelry collection premium',
    'jewelry background gold',
  ],
};

// Create directories if they don't exist
function ensureDirectories() {
  const dirs = ['products', 'categories', 'collections', 'banners'];
  dirs.forEach(dir => {
    const dirPath = path.join(IMAGES_DIR, dir);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      console.log(`✓ Created directory: ${dir}`);
    }
  });
}

// Download image from URL
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          resolve(filepath);
        });
      } else if (response.statusCode === 302 || response.statusCode === 301) {
        // Handle redirects
        file.close();
        if (fs.existsSync(filepath)) {
          fs.unlinkSync(filepath);
        }
        downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
      } else {
        file.close();
        if (fs.existsSync(filepath)) {
          fs.unlinkSync(filepath);
        }
        reject(new Error(`Failed to download: ${response.statusCode}`));
      }
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
      }
      reject(err);
    });
  });
}

// Get image from Unsplash API
async function getUnsplashImage(searchTerm, width = 800, height = 800) {
  return new Promise((resolve, reject) => {
    const url = `${BASE_URL}/photos/random?query=${encodeURIComponent(searchTerm)}&w=${width}&h=${height}&client_id=${UNSPLASH_ACCESS_KEY}`;
    
    https.get(url, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.urls && json.urls.regular) {
            resolve(json.urls.regular);
          } else if (json.errors) {
            reject(new Error(json.errors[0]));
          } else {
            reject(new Error('No image URL in response'));
          }
        } catch (err) {
          reject(err);
        }
      });
    }).on('error', reject);
  });
}

// Download product images
async function downloadProductImages() {
  console.log('\n📦 Downloading product images...');
  
  const products = {
    rings: 10,
    earrings: 10,
    necklaces: 8,
    bracelets: 8,
  };
  
  for (const [category, count] of Object.entries(products)) {
    const terms = SEARCH_TERMS.products[category] || [category];
    
    for (let i = 1; i <= count; i++) {
      try {
        const searchTerm = terms[Math.floor(Math.random() * terms.length)];
        const imageUrl = await getUnsplashImage(searchTerm, 800, 800);
        
        const filename1 = `${category}-${String(i).padStart(2, '0')}-1.jpg`;
        const filepath1 = path.join(IMAGES_DIR, 'products', filename1);
        
        await downloadImage(imageUrl, filepath1);
        console.log(`  ✓ Downloaded: ${filename1}`);
        
        // Download second image for some products
        if (i <= 5) {
          const imageUrl2 = await getUnsplashImage(searchTerm, 800, 800);
          const filename2 = `${category}-${String(i).padStart(2, '0')}-2.jpg`;
          const filepath2 = path.join(IMAGES_DIR, 'products', filename2);
          await downloadImage(imageUrl2, filepath2);
          console.log(`  ✓ Downloaded: ${filename2}`);
        }
        
        // Add delay to respect rate limits (50 requests per hour for free tier)
        await new Promise(resolve => setTimeout(resolve, 2000));
      } catch (error) {
        console.error(`  ✗ Failed to download ${category}-${i}:`, error.message);
      }
    }
  }
}

// Download category images
async function downloadCategoryImages() {
  console.log('\n📁 Downloading category images...');
  
  const categories = ['rings', 'earrings', 'necklaces', 'bracelets', 'mens', 'gifts'];
  
  for (const category of categories) {
    try {
      const searchTerm = SEARCH_TERMS.categories[category] || category;
      const imageUrl = await getUnsplashImage(searchTerm, 1200, 800);
      
      const filename = `${category}.jpg`;
      const filepath = path.join(IMAGES_DIR, 'categories', filename);
      
      await downloadImage(imageUrl, filepath);
      console.log(`  ✓ Downloaded: ${filename}`);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error(`  ✗ Failed to download ${category}:`, error.message);
    }
  }
}

// Download collection images
async function downloadCollectionImages() {
  console.log('\n🎨 Downloading collection images...');
  
  const collections = Object.keys(SEARCH_TERMS.collections);
  
  for (const collection of collections) {
    try {
      const searchTerm = SEARCH_TERMS.collections[collection];
      const imageUrl = await getUnsplashImage(searchTerm, 1200, 800);
      
      const filename = `${collection}.jpg`;
      const filepath = path.join(IMAGES_DIR, 'collections', filename);
      
      await downloadImage(imageUrl, filepath);
      console.log(`  ✓ Downloaded: ${filename}`);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error(`  ✗ Failed to download ${collection}:`, error.message);
    }
  }
}

// Download banner images
async function downloadBannerImages() {
  console.log('\n🎬 Downloading banner images...');
  
  for (let i = 1; i <= 5; i++) {
    try {
      const searchTerm = SEARCH_TERMS.banners[Math.floor(Math.random() * SEARCH_TERMS.banners.length)];
      const imageUrl = await getUnsplashImage(searchTerm, 1920, 600);
      
      const filename = `banner-${i}.jpg`;
      const filepath = path.join(IMAGES_DIR, 'banners', filename);
      
      await downloadImage(imageUrl, filepath);
      console.log(`  ✓ Downloaded: ${filename}`);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error(`  ✗ Failed to download banner-${i}:`, error.message);
    }
  }
}

// Main function
async function main() {
  console.log('🚀 Starting automatic image download...\n');
  
  if (!UNSPLASH_ACCESS_KEY) {
    console.log('⚠️  ERROR: Unsplash API key not found!');
    console.log('\nTo use this script:');
    console.log('1. Get a free API key from: https://unsplash.com/developers');
    console.log('2. Create a .env file in frontend directory:');
    console.log('   UNSPLASH_ACCESS_KEY=your_key_here');
    console.log('3. Make sure dotenv is installed: npm install dotenv');
    console.log('\nAlternatively, use download-images.js with environment variable.');
    process.exit(1);
  }
  
  ensureDirectories();
  
  try {
    await downloadProductImages();
    await downloadCategoryImages();
    await downloadCollectionImages();
    await downloadBannerImages();
    
    console.log('\n✅ Image download complete!');
    console.log('\n📝 Next steps:');
    console.log('1. Review downloaded images in /public/images/');
    console.log('2. Update product data files with correct image paths');
    console.log('3. Optimize images if needed (use tinypng.com)');
    console.log('4. Test the application to see images loading');
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

// Run the script
main();

