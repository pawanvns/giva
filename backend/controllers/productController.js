import asyncHandler from 'express-async-handler';
import Product from '../models/Product.js';

// @desc    Get all products
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res, next) => {
  try {
    const {
      category,
      collection,
      search,
      minPrice,
      maxPrice,
      sortBy = 'relevance',
      page = 1,
      limit = 12,
    } = req.query;

    const query = {};

    if (category) {
      query.category = category;
    }

    if (collection) {
      query.collections = collection;
    }

    if (search) {
      query.$text = { $search: search };
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const sortOptions = {};
    switch (sortBy) {
      case 'price-low':
        sortOptions.price = 1;
        break;
      case 'price-high':
        sortOptions.price = -1;
        break;
      case 'newest':
        sortOptions.createdAt = -1;
        break;
      case 'rating':
        sortOptions.rating = -1;
        break;
      default:
        sortOptions.createdAt = -1;
    }

    const skip = (Number(page) - 1) * Number(limit);

    const products = await Product.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(Number(limit));

    const total = await Product.countDocuments(query);

    res.json({
      products,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
      total,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product
// @route   GET /api/products/:slug or /api/admin/products/:id
// @access  Public (by slug) or Private/Admin (by id)
export const getProduct = asyncHandler(async (req, res) => {
  // For admin routes, use req.params.id
  // For public routes, use req.params.slug
  const param = req.params.id || req.params.slug;
  
  if (!param) {
    res.status(400);
    throw new Error('Product ID or slug is required');
  }

  // Check if it's an ObjectId (24 hex characters) or slug
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(param);
  
  console.log(`[getProduct] Param: ${param}, IsObjectId: ${isObjectId}, Route: ${req.route?.path}`);
  
  let product;
  try {
    if (isObjectId) {
      // Find by ID (for admin routes)
      console.log(`[getProduct] Finding by ID: ${param}`);
      product = await Product.findById(param);
    } else {
      // Find by slug (for public routes)
      console.log(`[getProduct] Finding by slug: ${param}`);
      product = await Product.findOne({ slug: param });
    }
  } catch (dbError) {
    console.error('[getProduct] Database error:', dbError);
    res.status(500);
    throw new Error(`Database error: ${dbError.message}`);
  }

  if (!product) {
    console.log(`[getProduct] Product not found: ${param}`);
    res.status(404);
    throw new Error(`Product not found with ${isObjectId ? 'ID' : 'slug'}: ${param}`);
  }

  console.log(`[getProduct] Product found: ${product.title}`);
  res.json(product);
});

// @desc    Create product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = asyncHandler(async (req, res) => {
  const product = new Product(req.body);
  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  Object.assign(product, req.body);
  const updatedProduct = await product.save();
  res.json(updatedProduct);
});

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  await Product.deleteOne({ _id: req.params.id });
  res.json({ message: 'Product removed' });
});

