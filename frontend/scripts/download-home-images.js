/**
 * Download Home Page Images
 * Downloads banner, category, and collection images for the home page
 * 
 * Usage: node scripts/download-home-images.js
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
const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY || 'x-d_BAfzWNz7K3Ruit-fwMIQUFXBxgwAZrJhU4kbRac';
const BASE_URL = 'https://api.unsplash.com';
const IMAGES_DIR = path.join(__dirname, '..', 'public', 'images');

// Search terms
const SEARCH_TERMS = {
  categories: {
    rings: 'jewelry rings collection display',
    earrings: 'jewelry earrings collection display',
    necklaces: 'jewelry necklaces collection display',
    bracelets: 'jewelry bracelets collection display',
    mens: 'mens jewelry collection',
    gifts: 'jewelry gift box',
  },
  collections: {
    'minimal-daily': 'minimalist jewelry simple elegant',
    'office-chic': 'professional jewelry elegant office',
    'wedding': 'wedding jewelry bridal collection',
    'trending-now': 'trendy jewelry modern fashion',
    'mens-premium': 'mens luxury jewelry premium',
    'budget-friendly': 'affordable jewelry beautiful',
  },
  banners: [
    'jewelry display elegant luxury',
    'jewelry showcase premium collection',
    'jewelry store beautiful display',
    'jewelry collection wedding',
    'jewelry background gold silver',
  ],
};

// Create directories if they don't exist
function ensureDirectories() {
  const dirs = ['banners', 'categories', 'collections'];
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
async function getUnsplashImage(searchTerm, width = 1200, height = 800) {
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
      const searchTerm = SEARCH_TERMS.banners[i - 1] || SEARCH_TERMS.banners[0];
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
  console.log('🚀 Starting home page image download...\n');
  
  ensureDirectories();
  
  try {
    await downloadBannerImages();
    await downloadCategoryImages();
    await downloadCollectionImages();
    
    console.log('\n✅ Home page image download complete!');
    console.log('\n📝 Images are now available at:');
    console.log('  - /public/images/banners/');
    console.log('  - /public/images/categories/');
    console.log('  - /public/images/collections/');
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

// Run the script
main();

