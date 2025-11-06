# Image Setup Guide for Aurora Jewel Co.

## ⚠️ Important Legal Notice

**DO NOT download images directly from Giva.co or any other copyrighted website.** This violates copyright laws and terms of service.

## ✅ Legal Alternatives

### 1. Royalty-Free Image Sources

#### Unsplash (Recommended)
- **Website**: https://unsplash.com
- **Search Terms**: "jewelry", "ring", "necklace", "earrings", "bracelet"
- **License**: Free for commercial use
- **Quality**: High-resolution, professional photos

**Direct Links:**
- Rings: https://unsplash.com/s/photos/ring
- Earrings: https://unsplash.com/s/photos/earrings
- Necklaces: https://unsplash.com/s/photos/necklace
- Bracelets: https://unsplash.com/s/photos/bracelet

#### Pexels
- **Website**: https://www.pexels.com
- **Search**: "jewelry", "silver jewelry", "gold jewelry"
- **License**: Free for commercial use

#### Pixabay
- **Website**: https://pixabay.com
- **Search**: "jewelry", "accessories"
- **License**: Free for commercial use

### 2. Image Specifications

#### Product Images
- **Size**: 800x800px or 1000x1000px (square)
- **Format**: JPG or WebP
- **Location**: `/public/images/products/`
- **Naming**: `{category}-{number}-{variant}.jpg`
  - Example: `ring-01-1.jpg`, `ring-01-2.jpg`

#### Category Images
- **Size**: 1200x800px
- **Format**: JPG or WebP
- **Location**: `/public/images/categories/`
- **Naming**: `{category-slug}.jpg`
  - Example: `rings.jpg`, `earrings.jpg`

#### Collection Images
- **Size**: 1200x800px
- **Format**: JPG or WebP
- **Location**: `/public/images/collections/`
- **Naming**: `{collection-slug}.jpg`
  - Example: `minimal-daily.jpg`

#### Banner Images
- **Size**: 1920x600px
- **Format**: JPG or WebP
- **Location**: `/public/images/banners/`
- **Naming**: `banner-{number}.jpg`
  - Example: `banner-1.jpg`

### 3. Quick Setup Steps

1. **Download Images**:
   - Visit Unsplash, Pexels, or Pixabay
   - Search for jewelry-related images
   - Download high-quality images

2. **Resize Images**:
   - Use online tools like:
     - https://www.iloveimg.com/resize-image
     - https://imageresizer.com
   - Or use image editing software

3. **Optimize Images**:
   - Compress images to reduce file size
   - Use tools like:
     - https://tinypng.com
     - https://squoosh.app

4. **Place Images**:
   - Copy images to appropriate directories:
     - Products → `/public/images/products/`
     - Categories → `/public/images/categories/`
     - Collections → `/public/images/collections/`
     - Banners → `/public/images/banners/`

5. **Update Data Files**:
   - Update image paths in:
     - `/src/data/products.json`
     - `/src/data/categories.json`
     - `/src/data/collections.json`
     - `/src/data/banners.json`

### 4. Placeholder Images

For development, you can use placeholder images:
- Open `/public/images/create-placeholder.html` in browser
- Generate placeholder images
- Use until you have real images

### 5. Example Image Paths

In your data files, reference images like this:
```json
{
  "images": [
    "/images/products/ring-01-1.jpg",
    "/images/products/ring-01-2.jpg"
  ]
}
```

## 📝 Notes

- Always check image licenses before use
- Give proper attribution if required
- Optimize images for web (reduce file size)
- Use WebP format for better performance (with JPG fallback)
- Consider lazy loading for better performance

## 🔗 Quick Links

- [Unsplash - Jewelry](https://unsplash.com/s/photos/jewelry)
- [Pexels - Jewelry](https://www.pexels.com/search/jewelry/)
- [Pixabay - Jewelry](https://pixabay.com/images/search/jewelry/)
- [Image Resizer](https://www.iloveimg.com/resize-image)
- [Image Compressor](https://tinypng.com)

