# Aurora Jewel Co. - Backend API

Node.js + Express + MongoDB backend API for Aurora Jewel Co. e-commerce platform.

## Tech Stack

- **Node.js** - Runtime environment
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication (for future implementation)
- **bcryptjs** - Password hashing

## Database

- **Database Name**: `givadb`
- **Connection**: MongoDB (default: `mongodb://localhost:27017/givadb`)

## Setup

### Prerequisites

- Node.js 18+
- MongoDB installed and running locally, or MongoDB Atlas connection string

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/givadb
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

4. Start MongoDB (if running locally):
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
# or
brew services start mongodb-community
```

5. Seed the database (optional):
```bash
npm run seed
```

6. Start the server:
```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

## API Endpoints

### Products
- `GET /api/products` - Get all products (with filters, pagination, sorting)
- `GET /api/products/:slug` - Get single product by slug
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

**Query Parameters for GET /api/products:**
- `category` - Filter by category
- `collection` - Filter by collection
- `search` - Search in title/description
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `sortBy` - Sort by: `relevance`, `price-low`, `price-high`, `newest`, `rating`
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 12)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories?parentId=xxx` - Get subcategories
- `GET /api/categories/:slug` - Get single category
- `POST /api/categories` - Create category (Admin)

### Collections
- `GET /api/collections` - Get all collections
- `GET /api/collections/:slug` - Get single collection
- `POST /api/collections` - Create collection (Admin)

### Banners
- `GET /api/banners` - Get all active banners
- `POST /api/banners` - Create banner (Admin)

### FAQs
- `GET /api/faqs` - Get all FAQs
- `GET /api/faqs?category=general` - Get FAQs by category
- `POST /api/faqs` - Create FAQ (Admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order by ID
- `GET /api/orders/myorders` - Get user orders (requires auth)

### Health Check
- `GET /api/health` - API health check

## Models

### Product
- Basic info (title, description, price)
- Category and collections
- Images array
- Options (size, finish)
- Stock and badges
- Ratings and reviews

### Category
- Hierarchical structure (parentId)
- Slug, name, description, image

### Collection
- Featured collections
- Products array

### Order
- Order items with product references
- Shipping address
- Payment information
- Order status

### User
- Authentication fields
- Addresses array
- Role (user/admin)

## Environment Variables

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV` - Environment (development/production)

## Development

The server runs on `http://localhost:5000` by default.

Use `npm run dev` for development with auto-reload (nodemon).

## Future Enhancements

- [ ] User authentication and authorization
- [ ] File upload for images
- [ ] Email notifications
- [ ] Payment integration
- [ ] Order tracking
- [ ] Admin dashboard API
- [ ] Product reviews and ratings
- [ ] Wishlist API
- [ ] Search with Elasticsearch
- [ ] Caching with Redis

