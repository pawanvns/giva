/**
 * Create Placeholder Images
 * Creates placeholder images for banners, categories, and collections
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const IMAGES_DIR = path.join(__dirname, '..', 'public', 'images');

// SVG template for placeholder
function createPlaceholderSVG(width, height, text) {
  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#f5f5f5;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#e0e0e0;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#grad)"/>
  <text x="50%" y="45%" font-family="Arial, sans-serif" font-size="${Math.min(width, height) / 10}" fill="#666" text-anchor="middle" dominant-baseline="middle">Aurora Jewel Co.</text>
  <text x="50%" y="55%" font-family="Arial, sans-serif" font-size="${Math.min(width, height) / 15}" fill="#999" text-anchor="middle" dominant-baseline="middle">${text}</text>
</svg>`;
}

// Create placeholder images
function createPlaceholders() {
  console.log('🎨 Creating placeholder images...\n');

  // Banners (1920x600)
  console.log('📸 Creating banner placeholders...');
  for (let i = 1; i <= 5; i++) {
    const filepath = path.join(IMAGES_DIR, 'banners', `banner-${i}.svg`);
    const svg = createPlaceholderSVG(1920, 600, `Banner ${i}`);
    fs.writeFileSync(filepath, svg);
    console.log(`  ✓ Created: banner-${i}.svg`);
  }

  // Categories (1200x800)
  console.log('\n📁 Creating category placeholders...');
  const categories = ['rings', 'earrings', 'necklaces', 'bracelets', 'mens', 'gifts'];
  categories.forEach(category => {
    const filepath = path.join(IMAGES_DIR, 'categories', `${category}.svg`);
    const svg = createPlaceholderSVG(1200, 800, category.charAt(0).toUpperCase() + category.slice(1));
    fs.writeFileSync(filepath, svg);
    console.log(`  ✓ Created: ${category}.svg`);
  });

  // Collections (1200x800)
  console.log('\n🎨 Creating collection placeholders...');
  const collections = [
    'minimal-daily',
    'office-chic',
    'wedding',
    'trending-now',
    'mens-premium',
    'budget-friendly'
  ];
  collections.forEach(collection => {
    const filepath = path.join(IMAGES_DIR, 'collections', `${collection}.svg`);
    const displayName = collection.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
    const svg = createPlaceholderSVG(1200, 800, displayName);
    fs.writeFileSync(filepath, svg);
    console.log(`  ✓ Created: ${collection}.svg`);
  });

  console.log('\n✅ Placeholder images created!');
  console.log('\n⚠️  Note: These are SVG placeholders. For production, replace with actual images.');
}

// Ensure directories exist
function ensureDirectories() {
  const dirs = ['banners', 'categories', 'collections'];
  dirs.forEach(dir => {
    const dirPath = path.join(IMAGES_DIR, dir);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
  });
}

// Main
ensureDirectories();
createPlaceholders();

