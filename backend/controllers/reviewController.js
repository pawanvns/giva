import asyncHandler from 'express-async-handler';
import Review from '../models/Review.js';
import Product from '../models/Product.js';

// @desc    Get reviews for a product
// @route   GET /api/reviews/product/:productId
// @access  Public
export const getProductReviews = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const { page = 1, limit = 10, sort = 'newest' } = req.query;

  const sortOptions = {
    newest: { createdAt: -1 },
    oldest: { createdAt: 1 },
    helpful: { helpful: -1 },
    ratingHigh: { rating: -1 },
    ratingLow: { rating: 1 },
  };

  const reviews = await Review.find({ product: productId })
    .populate('user', 'name email')
    .sort(sortOptions[sort] || sortOptions.newest)
    .limit(Number(limit))
    .skip((Number(page) - 1) * Number(limit));

  const total = await Review.countDocuments({ product: productId });

  res.json({
    reviews,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    total,
  });
});

// @desc    Create a review
// @route   POST /api/reviews
// @access  Private
export const createReview = asyncHandler(async (req, res) => {
  const { productId, rating, title, comment, images } = req.body;

  // Check if user already reviewed this product
  const existingReview = await Review.findOne({
    product: productId,
    user: req.user._id,
  });

  if (existingReview) {
    res.status(400);
    throw new Error('You have already reviewed this product');
  }

  const review = await Review.create({
    product: productId,
    user: req.user._id,
    rating,
    title,
    comment,
    images: images || [],
  });

  // Update product rating
  const product = await Product.findById(productId);
  if (product) {
    const allReviews = await Review.find({ product: productId });
    const avgRating =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    product.rating = Math.round(avgRating * 10) / 10;
    product.reviewsCount = allReviews.length;
    await product.save();
  }

  const populatedReview = await Review.findById(review._id).populate(
    'user',
    'name email'
  );

  res.status(201).json(populatedReview);
});

// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Private
export const updateReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  // Check if user owns the review
  if (review.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this review');
  }

  review.rating = req.body.rating || review.rating;
  review.title = req.body.title || review.title;
  review.comment = req.body.comment || review.comment;
  review.images = req.body.images || review.images;

  await review.save();

  // Update product rating
  const product = await Product.findById(review.product);
  if (product) {
    const allReviews = await Review.find({ product: review.product });
    const avgRating =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    product.rating = Math.round(avgRating * 10) / 10;
    await product.save();
  }

  const populatedReview = await Review.findById(review._id).populate(
    'user',
    'name email'
  );

  res.json(populatedReview);
});

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private
export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  // Check if user owns the review or is admin
  if (
    review.user.toString() !== req.user._id.toString() &&
    req.user.role !== 'admin'
  ) {
    res.status(403);
    throw new Error('Not authorized to delete this review');
  }

  const productId = review.product;

  await Review.findByIdAndDelete(req.params.id);

  // Update product rating
  const product = await Product.findById(productId);
  if (product) {
    const allReviews = await Review.find({ product: productId });
    if (allReviews.length > 0) {
      const avgRating =
        allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
      product.rating = Math.round(avgRating * 10) / 10;
      product.reviewsCount = allReviews.length;
    } else {
      product.rating = 0;
      product.reviewsCount = 0;
    }
    await product.save();
  }

  res.json({ message: 'Review deleted' });
});

// @desc    Mark review as helpful
// @route   POST /api/reviews/:id/helpful
// @access  Public
export const markHelpful = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  review.helpful = (review.helpful || 0) + 1;
  await review.save();

  res.json({ helpful: review.helpful });
});

