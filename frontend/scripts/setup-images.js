/**
 * Image Setup Helper Script
 * 
 * This script helps you set up placeholder images for development.
 * Run: node scripts/setup-images.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicDir = path.join(__dirname, '..', 'public', 'images');
const placeholderUrl = 'https://via.placeholder.com/800x800/cccccc/666666?text=Product+Image';

// Create directories
const directories = ['products', 'categories', 'collections', 'banners'];

directories.forEach(dir => {
  const dirPath = path.join(publicDir, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
});

// Create a simple HTML file with instructions
const instructions = `
<!DOCTYPE html>
<html>
<head>
  <title>Image Setup Instructions</title>
</head>
<body>
  <h1>Image Setup Instructions</h1>
  <p>To add images to your project:</p>
  <ol>
    <li>Download royalty-free jewelry images from:
      <ul>
        <li><a href="https://unsplash.com/s/photos/jewelry">Unsplash</a></li>
        <li><a href="https://www.pexels.com/search/jewelry/">Pexels</a></li>
        <li><a href="https://pixabay.com/images/search/jewelry/">Pixabay</a></li>
      </ul>
    </li>
    <li>Resize images to recommended dimensions</li>
    <li>Place images in the appropriate directories:
      <ul>
        <li>Product images → /public/images/products/</li>
        <li>Category images → /public/images/categories/</li>
        <li>Collection images → /public/images/collections/</li>
        <li>Banner images → /public/images/banners/</li>
      </ul>
    </li>
    <li>Update image paths in your data files</li>
  </ol>
  
  <h2>Quick Links for Free Images:</h2>
  <ul>
    <li><a href="https://unsplash.com/s/photos/ring">Rings</a></li>
    <li><a href="https://unsplash.com/s/photos/earrings">Earrings</a></li>
    <li><a href="https://unsplash.com/s/photos/necklace">Necklaces</a></li>
    <li><a href="https://unsplash.com/s/photos/bracelet">Bracelets</a></li>
  </ul>
</body>
</html>
`;

fs.writeFileSync(
  path.join(publicDir, 'instructions.html'),
  instructions
);

console.log('\n✅ Image directories created!');
console.log('\n📝 Next steps:');
console.log('1. Download royalty-free images from Unsplash, Pexels, or Pixabay');
console.log('2. Place them in the appropriate directories');
console.log('3. Update image paths in your data files');
console.log('\n⚠️  Important: Do NOT download images from Giva.co or other copyrighted sources');
console.log('\n📖 See public/images/instructions.html for detailed instructions');

