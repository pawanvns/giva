# Troubleshooting Image Display Issues

## Issue: Images not showing on category pages

### Quick Fixes

1. **Hard Refresh the Browser**
   - Press `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
   - This clears the browser cache

2. **Restart Dev Server**
   - Stop the dev server (Ctrl+C)
   - Run `npm run dev` again

3. **Check Browser Console**
   - Open DevTools (F12)
   - Check Console tab for 404 errors
   - Check Network tab to see if images are loading

### Verify Image Paths

1. **Check if images exist:**
   ```bash
   # Should show image files
   ls frontend/public/images/products/
   ```

2. **Verify image paths in products.json:**
   - Images should start with `/images/products/`
   - Example: `/images/products/rings-01-1.jpg`

3. **Check actual file names:**
   - Downloaded images use plural: `rings-01-1.jpg`
   - Not singular: `ring-01-1.jpg`

### Common Issues

**Issue 1: Image paths don't match file names**
- **Fix**: Update `products.json` to match actual downloaded file names
- Files are named: `rings-01-1.jpg`, `earrings-01-1.jpg`, etc.

**Issue 2: Images not in public folder**
- **Fix**: Ensure images are in `/public/images/products/`
- Vite serves files from `/public` at root path `/`

**Issue 3: Browser cache**
- **Fix**: Hard refresh (Ctrl+Shift+R) or clear cache

**Issue 4: Dev server not restarted**
- **Fix**: Restart the Vite dev server

### Testing Image Paths

Open these URLs directly in browser:
- http://localhost:5173/images/products/rings-01-1.jpg
- http://localhost:5173/images/products/earrings-01-1.jpg
- http://localhost:5173/images/placeholder.svg

If these don't load, the issue is with file paths or server configuration.

### Current Image Status

✅ Images downloaded: 50+ files
✅ Image paths updated in products.json
✅ Placeholder image created
✅ ProductCard component updated

If images still don't show:
1. Check browser console for errors
2. Verify images are in correct directory
3. Try hard refresh
4. Restart dev server

