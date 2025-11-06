# Aurora Jewel Co. - E-commerce Frontend

A production-ready React e-commerce storefront built with modern web technologies. This is a Giva-style clone with 100% original designs, components, and content.

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **CSS Modules** - Scoped styling
- **Context API + Reducers** - State management

## Features

- 🛍️ **Product Catalog** - Browse products by category and collection
- 🔍 **Search** - Client-side search with autocomplete
- 🛒 **Shopping Cart** - Add to cart, quantity management, persistent storage
- ❤️ **Wishlist** - Save favorite products
- 📱 **Responsive Design** - Mobile-first, works on all devices
- ♿ **Accessibility** - ARIA labels, keyboard navigation, focus management
- 🎨 **Modern UI** - Clean, elegant design with smooth animations
- ⚡ **Performance** - Code splitting, lazy loading, optimized images

## Project Structure

```
src/
  /assets          - Icons, SVG files
  /components      - Reusable UI components
  /features        - Feature modules (cart, wishlist, toast)
  /pages           - Page components
  /data            - JSON mock data
  /hooks           - Custom React hooks
  /lib             - Utility functions
  /styles          - Global styles and design tokens
  /routes.tsx      - Route definitions
  App.tsx          - Main app component
  main.tsx          - Entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Data Structure

### Products

Products are stored in `/src/data/products.json`. Each product includes:
- Basic info (title, description, price)
- Images array
- Category and collections
- Options (size, finish)
- Stock and badges
- Ratings and reviews

### Categories

Categories are hierarchical with parent-child relationships. Main categories include:
- Rings
- Earrings
- Necklaces
- Bracelets
- Men's Collection
- Gifts

### Collections

Featured collections like "Minimal Daily", "Office Chic", "Wedding", etc.

## Customization

### Design Tokens

Edit `/src/styles/tokens.css` to customize:
- Colors (primary, secondary, accent)
- Typography (fonts, sizes, weights)
- Spacing scale
- Shadows and border radius

### Adding Products

1. Add product data to `/src/data/products.json`
2. Ensure images are in `/public/images/products/`
3. Reference images as `/images/products/your-image.jpg`

### Styling

Components use CSS Modules. Each component has its own `.module.css` file for scoped styles.

## Features in Detail

### Shopping Cart
- Add/remove items
- Update quantities
- Persistent storage (localStorage)
- Price calculations with discounts
- Shipping cost calculation

### Wishlist
- Add/remove items
- Persistent storage
- Quick toggle on product cards

### Search
- Debounced search input
- Autocomplete with recent searches
- Product suggestions
- Navigate to search results page

### Filters
- Price range
- Metal type
- Color stones
- Occasion
- Style
- Size
- Availability

### Product Pages
- Image gallery with thumbnails
- Size and finish selection
- Stock status
- Pincode delivery checker
- Related products
- Accordion sections for details

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Code splitting for routes
- Lazy loading of components
- Optimized images
- Minimal bundle size
- Fast initial load

## Accessibility

- Semantic HTML
- ARIA labels and roles
- Keyboard navigation
- Focus management
- Screen reader support
- High contrast support

## License

This project is for demonstration purposes. All designs and content are original.

## Notes

- No backend required - all data is local JSON
- Images are placeholders - replace with actual product images
- Payment processing is mocked
- Authentication is simulated

## Future Enhancements

- [ ] Backend integration
- [ ] Real payment processing
- [ ] User authentication
- [ ] Order history
- [ ] Product reviews and ratings
- [ ] Advanced filters
- [ ] Product comparison
- [ ] Multi-language support
- [ ] Dark mode

