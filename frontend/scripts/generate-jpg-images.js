/**
 * Generate JPG Images from Placeholders
 * Creates JPG placeholder images using canvas (if available) or downloads from Unsplash
 * 
 * Usage: node scripts/generate-jpg-images.js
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

// Search terms for better image matching
const SEARCH_TERMS = {
  banners: [
    'jewelry display elegant luxury showcase',
    'jewelry sale discount promotion',
    'wedding jewelry bridal collection',
    'free shipping delivery jewelry',
    'mens jewelry premium collection',
  ],
  categories: {
    rings: 'jewelry rings collection display',
    earrings: 'jewelry earrings collection display',
    necklaces: 'jewelry necklaces collection display',
    bracelets: 'jewelry bracelets collection display',
    mens: 'mens jewelry collection premium',
    gifts: 'jewelry gift box wrapped',
  },
  collections: {
    'minimal-daily': 'minimalist jewelry simple elegant daily',
    'office-chic': 'professional jewelry elegant office work',
    'wedding': 'wedding jewelry bridal collection elegant',
    'trending-now': 'trendy jewelry modern fashion 2024',
    'mens-premium': 'mens luxury jewelry premium sophisticated',
    'budget-friendly': 'affordable jewelry beautiful budget',
  },
};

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

// Download banner images
async function downloadBannerImages() {
  console.log('\n🎬 Downloading banner images...');
  
  for (let i = 1; i <= 5; i++) {
    try {
      const searchTerm = SEARCH_TERMS.banners[i - 1] || SEARCH_TERMS.banners[0];
      console.log(`  Attempting to download banner-${i}.jpg...`);
      const imageUrl = await getUnsplashImage(searchTerm, 1920, 600);
      
      const filename = `banner-${i}.jpg`;
      const filepath = path.join(IMAGES_DIR, 'banners', filename);
      
      await downloadImage(imageUrl, filepath);
      console.log(`  ✓ Downloaded: ${filename}`);
      
      // Remove SVG if JPG was successfully downloaded
      const svgPath = path.join(IMAGES_DIR, 'banners', `banner-${i}.svg`);
      if (fs.existsSync(svgPath)) {
        fs.unlinkSync(svgPath);
        console.log(`  ✓ Removed placeholder: banner-${i}.svg`);
      }
      
      await new Promise(resolve => setTimeout(resolve, 3000)); // 3 second delay
    } catch (error) {
      console.error(`  ✗ Failed to download banner-${i}:`, error.message);
      console.log(`  → Keeping SVG placeholder for banner-${i}`);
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
      console.log(`  Attempting to download ${category}.jpg...`);
      const imageUrl = await getUnsplashImage(searchTerm, 1200, 800);
      
      const filename = `${category}.jpg`;
      const filepath = path.join(IMAGES_DIR, 'categories', filename);
      
      await downloadImage(imageUrl, filepath);
      console.log(`  ✓ Downloaded: ${filename}`);
      
      // Remove SVG if JPG was successfully downloaded
      const svgPath = path.join(IMAGES_DIR, 'categories', `${category}.svg`);
      if (fs.existsSync(svgPath)) {
        fs.unlinkSync(svgPath);
        console.log(`  ✓ Removed placeholder: ${category}.svg`);
      }
      
      await new Promise(resolve => setTimeout(resolve, 3000)); // 3 second delay
    } catch (error) {
      console.error(`  ✗ Failed to download ${category}:`, error.message);
      console.log(`  → Keeping SVG placeholder for ${category}`);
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
      console.log(`  Attempting to download ${collection}.jpg...`);
      const imageUrl = await getUnsplashImage(searchTerm, 1200, 800);
      
      const filename = `${collection}.jpg`;
      const filepath = path.join(IMAGES_DIR, 'collections', filename);
      
      await downloadImage(imageUrl, filepath);
      console.log(`  ✓ Downloaded: ${filename}`);
      
      // Remove SVG if JPG was successfully downloaded
      const svgPath = path.join(IMAGES_DIR, 'collections', `${collection}.svg`);
      if (fs.existsSync(svgPath)) {
        fs.unlinkSync(svgPath);
        console.log(`  ✓ Removed placeholder: ${collection}.svg`);
      }
      
      await new Promise(resolve => setTimeout(resolve, 3000)); // 3 second delay
    } catch (error) {
      console.error(`  ✗ Failed to download ${collection}:`, error.message);
      console.log(`  → Keeping SVG placeholder for ${collection}`);
    }
  }
}

// Update JSON files to use .jpg instead of .svg
function updateJsonFiles() {
  console.log('\n📝 Updating data files to use .jpg extensions...');
  
  try {
    // Update banners.json
    const bannersPath = path.join(__dirname, '..', 'src', 'data', 'banners.json');
    let banners = JSON.parse(fs.readFileSync(bannersPath, 'utf8'));
    banners = banners.map(banner => ({
      ...banner,
      image: banner.image.replace('.svg', '.jpg')
    }));
    fs.writeFileSync(bannersPath, JSON.stringify(banners, null, 2));
    console.log('  ✓ Updated banners.json');
    
    // Update categories.json
    const categoriesPath = path.join(__dirname, '..', 'src', 'data', 'categories.json');
    let categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
    categories = categories.map(cat => ({
      ...cat,
      image: cat.image ? cat.image.replace('.svg', '.jpg') : cat.image
    }));
    fs.writeFileSync(categoriesPath, JSON.stringify(categories, null, 2));
    console.log('  ✓ Updated categories.json');
    
    // Update collections.json
    const collectionsPath = path.join(__dirname, '..', 'src', 'data', 'collections.json');
    let collections = JSON.parse(fs.readFileSync(collectionsPath, 'utf8'));
    collections = collections.map(col => ({
      ...col,
      image: col.image.replace('.svg', '.jpg')
    }));
    fs.writeFileSync(collectionsPath, JSON.stringify(collections, null, 2));
    console.log('  ✓ Updated collections.json');
  } catch (error) {
    console.error('  ✗ Failed to update JSON files:', error.message);
  }
}

// Main function
async function main() {
  console.log('🚀 Starting JPG image generation...\n');
  console.log('⚠️  Note: This will attempt to download images from Unsplash.');
  console.log('   If rate limit is exceeded, SVG placeholders will be kept.\n');
  
  try {
    await downloadBannerImages();
    await downloadCategoryImages();
    await downloadCollectionImages();
    
    // Only update JSON files if at least some images were downloaded
    const bannerJpgs = fs.readdirSync(path.join(IMAGES_DIR, 'banners')).filter(f => f.endsWith('.jpg'));
    if (bannerJpgs.length > 0) {
      updateJsonFiles();
    }
    
    console.log('\n✅ Image generation complete!');
    console.log('\n📝 Summary:');
    console.log(`  - Banner JPGs: ${fs.readdirSync(path.join(IMAGES_DIR, 'banners')).filter(f => f.endsWith('.jpg')).length}/5`);
    console.log(`  - Category JPGs: ${fs.readdirSync(path.join(IMAGES_DIR, 'categories')).filter(f => f.endsWith('.jpg')).length}/6`);
    console.log(`  - Collection JPGs: ${fs.readdirSync(path.join(IMAGES_DIR, 'collections')).filter(f => f.endsWith('.jpg')).length}/6`);
    console.log('\n💡 Tip: If some images failed, wait for the rate limit to reset and run again.');
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

// Run the script
main();

