# Image Download Scripts

## Automatic Image Downloader

### Setup

1. **Get Unsplash API Key** (Free):
   - Visit: https://unsplash.com/developers
   - Create a developer account
   - Create a new application
   - Copy your Access Key

2. **Set API Key**:

   **Option A: Environment Variable**
   ```bash
   # Windows PowerShell
   $env:UNSPLASH_ACCESS_KEY="your_key_here"
   
   # Windows CMD
   set UNSPLASH_ACCESS_KEY=your_key_here
   
   # Mac/Linux
   export UNSPLASH_ACCESS_KEY="your_key_here"
   ```

   **Option B: .env File**
   - Create `.env` file in `frontend/` directory
   - Add: `UNSPLASH_ACCESS_KEY=your_key_here`
   - Install dotenv: `npm install dotenv`
   - Update script to load .env

3. **Run the Script**:
   ```bash
   cd frontend
   node scripts/download-images.js
   ```

### What It Does

- Downloads royalty-free jewelry images from Unsplash
- Organizes images into proper directories:
  - Products: `/public/images/products/`
  - Categories: `/public/images/categories/`
  - Collections: `/public/images/collections/`
  - Banners: `/public/images/banners/`
- Automatically names files according to convention
- Respects API rate limits with delays

### Without API Key

If no API key is provided, the script will create placeholder SVG images instead.

### Manual Alternative

If you prefer to download images manually:
1. Visit https://unsplash.com/s/photos/jewelry
2. Download images
3. Place in appropriate directories
4. Rename according to convention

### Image Optimization

After downloading, optimize images:
- Use https://tinypng.com
- Or use https://squoosh.app
- Reduces file size for better performance

