/**
 * Automatic Image Downloader
 * Downloads royalty-free jewelry images from Unsplash API
 * 
 * Usage: node scripts/download-images.js
 * 
 * Note: You'll need an Unsplash API key (free at https://unsplash.com/developers)
 * Set it as environment variable: UNSPLASH_ACCESS_KEY=your_key
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY || 'YOUR_UNSPLASH_ACCESS_KEY';
const BASE_URL = 'https://api.unsplash.com';
const IMAGES_DIR = path.join(__dirname, '..', 'public', 'images');

// Search terms for different categories
const SEARCH_TERMS = {
  products: {
    rings: ['silver ring', 'gold ring', 'jewelry ring'],
    earrings: ['silver earrings', 'gold earrings', 'stud earrings'],
    necklaces: ['silver necklace', 'pendant necklace', 'chain necklace'],
    bracelets: ['silver bracelet', 'gold bracelet', 'charm bracelet'],
  },
  categories: {
    rings: 'jewelry rings',
    earrings: 'jewelry earrings',
    necklaces: 'jewelry necklaces',
    bracelets: 'jewelry bracelets',
  },
  collections: {
    'minimal-daily': 'minimalist jewelry',
    'office-chic': 'professional jewelry',
    'wedding': 'wedding jewelry',
    'trending-now': 'trendy jewelry',
  },
  banners: ['jewelry display', 'jewelry showcase', 'luxury jewelry'],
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
        fs.unlinkSync(filepath);
        downloadImage(response.headers.location, filepath).then(resolve).catch(reject);
      } else {
        file.close();
        fs.unlinkSync(filepath);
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
    rings: 5,
    earrings: 5,
    necklaces: 5,
    bracelets: 5,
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
        if (i <= 3) {
          const imageUrl2 = await getUnsplashImage(searchTerm, 800, 800);
          const filename2 = `${category}-${String(i).padStart(2, '0')}-2.jpg`;
          const filepath2 = path.join(IMAGES_DIR, 'products', filename2);
          await downloadImage(imageUrl2, filepath2);
          console.log(`  ✓ Downloaded: ${filename2}`);
        }
        
        // Add delay to respect rate limits
        await new Promise(resolve => setTimeout(resolve, 1000));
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
      
      await new Promise(resolve => setTimeout(resolve, 1000));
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
      
      await new Promise(resolve => setTimeout(resolve, 1000));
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
      
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      console.error(`  ✗ Failed to download banner-${i}:`, error.message);
    }
  }
}

// Create placeholder image (fallback if API fails)
function createPlaceholderImage(filepath, width, height, text) {
  // This is a simple SVG placeholder
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#f5f5f5;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#e0e0e0;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad)"/>
  <rect x="10" y="10" width="${width-20}" height="${height-20}" fill="none" stroke="#ccc" stroke-width="2" stroke-dasharray="10,5"/>
  <text x="50%" y="45%" font-family="Arial, sans-serif" font-size="24" fill="#999" text-anchor="middle" dominant-baseline="middle">${text}</text>
  <text x="50%" y="55%" font-family="Arial, sans-serif" font-size="16" fill="#999" text-anchor="middle" dominant-baseline="middle">${width} x ${height}</text>
</svg>`;
  
  fs.writeFileSync(filepath.replace('.jpg', '.svg'), svg);
}

// Main function
async function main() {
  console.log('🚀 Starting automatic image download...\n');
  
  if (UNSPLASH_ACCESS_KEY === 'YOUR_UNSPLASH_ACCESS_KEY') {
    console.log('⚠️  WARNING: Unsplash API key not set!');
    console.log('\nTo use this script:');
    console.log('1. Get a free API key from: https://unsplash.com/developers');
    console.log('2. Set it as environment variable:');
    console.log('   Windows: $env:UNSPLASH_ACCESS_KEY="your_key"');
    console.log('   Mac/Linux: export UNSPLASH_ACCESS_KEY="your_key"');
    console.log('3. Or create a .env file in frontend directory with:');
    console.log('   UNSPLASH_ACCESS_KEY=your_key');
    console.log('\nCreating placeholder images instead...\n');
    
    ensureDirectories();
    
    // Create placeholder images
    const placeholders = [
      { dir: 'products', name: 'ring-01-1', size: [800, 800], text: 'Ring' },
      { dir: 'products', name: 'earrings-01-1', size: [800, 800], text: 'Earrings' },
      { dir: 'categories', name: 'rings', size: [1200, 800], text: 'Rings Category' },
      { dir: 'banners', name: 'banner-1', size: [1920, 600], text: 'Banner' },
    ];
    
    placeholders.forEach(p => {
      const filepath = path.join(IMAGES_DIR, p.dir, `${p.name}.svg`);
      createPlaceholderImage(filepath, p.size[0], p.size[1], p.text);
      console.log(`✓ Created placeholder: ${p.name}.svg`);
    });
    
    return;
  }
  
  ensureDirectories();
  
  try {
    await downloadProductImages();
    await downloadCategoryImages();
    await downloadCollectionImages();
    await downloadBannerImages();
    
    console.log('\n✅ Image download complete!');
    console.log('\n📝 Next steps:');
    console.log('1. Review downloaded images');
    console.log('2. Update product data files with correct image paths');
    console.log('3. Optimize images if needed (use tinypng.com)');
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

// Run the script
main();

