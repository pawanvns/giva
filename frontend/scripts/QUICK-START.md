# Quick Start: Automatic Image Download

## 🚀 Fast Setup (3 Steps)

### Step 1: Get Unsplash API Key (Free)
1. Visit: https://unsplash.com/developers
2. Sign up / Log in
3. Click "New Application"
4. Fill in details (any name is fine)
5. Copy your **Access Key**

### Step 2: Set API Key

**Option A: Using .env file (Recommended)**
```bash
# Create .env file in frontend/ directory
echo "UNSPLASH_ACCESS_KEY=your_key_here" > .env
```

**Option B: Using Environment Variable**
```bash
# Windows PowerShell
$env:UNSPLASH_ACCESS_KEY="your_key_here"

# Windows CMD
set UNSPLASH_ACCESS_KEY=your_key_here

# Mac/Linux
export UNSPLASH_ACCESS_KEY="your_key_here"
```

### Step 3: Run the Script

**With .env file:**
```bash
cd frontend
npm install dotenv  # If not already installed
npm run download-images:env
```

**With environment variable:**
```bash
cd frontend
npm run download-images
```

## 📦 What Gets Downloaded

- **Product Images**: 36+ images (rings, earrings, necklaces, bracelets)
- **Category Images**: 6 category images
- **Collection Images**: 6 collection images  
- **Banner Images**: 5 homepage banners

All images are automatically:
- ✅ Downloaded from Unsplash (royalty-free)
- ✅ Organized into correct directories
- ✅ Named according to convention
- ✅ Sized appropriately (800x800 for products, etc.)

## ⚠️ Rate Limits

Unsplash free tier allows **50 requests per hour**. The script includes delays to respect this limit.

If you hit the limit, wait an hour and run again, or upgrade to a paid plan.

## 🎯 After Download

1. Images will be in `/public/images/` directories
2. Update your data files (`products.json`, etc.) with correct paths
3. Test the app - images should load automatically!

## ❓ Troubleshooting

**"API key not found"**
- Make sure .env file exists in `frontend/` directory
- Check that UNSPLASH_ACCESS_KEY is set correctly

**"Rate limit exceeded"**
- Wait 1 hour and try again
- Or upgrade Unsplash plan

**"Failed to download"**
- Check internet connection
- Verify API key is valid
- Try running script again

