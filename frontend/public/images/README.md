# Images Directory

This directory contains all product images, category images, collection images, and banners.

## Directory Structure

```
images/
  ├── products/       # Product images (e.g., ring-01-1.jpg, earrings-02-1.jpg)
  ├── categories/     # Category images (e.g., rings.jpg, earrings.jpg)
  ├── collections/    # Collection images (e.g., minimal-daily.jpg)
  ├── banners/        # Homepage banner images (e.g., banner-1.jpg)
  └── placeholder.jpg # Fallback placeholder image
```

## Image Guidelines

### Legal Considerations
- **Do NOT** download images directly from Giva.co or other copyrighted sources
- Use royalty-free images from sources like:
  - Unsplash (https://unsplash.com)
  - Pexels (https://www.pexels.com)
  - Pixabay (https://pixabay.com)
  - FreePik (https://www.freepik.com) - check license

### Image Specifications
- **Product Images**: 
  - Recommended size: 800x800px or 1000x1000px
  - Format: JPG or WebP
  - Aspect ratio: 1:1 (square)
  
- **Category/Collection Images**:
  - Recommended size: 1200x800px
  - Format: JPG or WebP
  - Aspect ratio: 3:2

- **Banner Images**:
  - Recommended size: 1920x600px
  - Format: JPG or WebP
  - Aspect ratio: 16:5

## Adding Images

1. Download royalty-free jewelry images from the sources above
2. Resize and optimize images before adding
3. Name files descriptively (e.g., `ring-silver-01.jpg`)
4. Place in appropriate subdirectory
5. Update product data in `/src/data/products.json` with correct image paths

## Placeholder Image

A placeholder image (`placeholder.jpg`) is used as fallback when product images are missing. You can create a simple placeholder or download one from placeholder services.

