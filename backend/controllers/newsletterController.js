import asyncHandler from 'express-async-handler';
import Newsletter from '../models/Newsletter.js';

// @desc    Subscribe to newsletter
// @route   POST /api/newsletter/subscribe
// @access  Public
export const subscribe = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    res.status(400);
    throw new Error('Email is required');
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    res.status(400);
    throw new Error('Invalid email format');
  }

  // Check if email already exists
  const existing = await Newsletter.findOne({ email: email.toLowerCase() });

  if (existing) {
    if (existing.status === 'active') {
      res.status(400);
      throw new Error('Email is already subscribed');
    } else {
      // Reactivate subscription
      existing.status = 'active';
      existing.subscribedAt = new Date();
      existing.unsubscribedAt = undefined;
      await existing.save();
      return res.json({
        message: 'Successfully resubscribed to newsletter',
        email: existing.email,
      });
    }
  }

  // Create new subscription
  const subscription = await Newsletter.create({
    email: email.toLowerCase(),
    status: 'active',
  });

  res.status(201).json({
    message: 'Successfully subscribed to newsletter',
    email: subscription.email,
  });
});

// @desc    Unsubscribe from newsletter
// @route   POST /api/newsletter/unsubscribe
// @access  Public
export const unsubscribe = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    res.status(400);
    throw new Error('Email is required');
  }

  const subscription = await Newsletter.findOne({ email: email.toLowerCase() });

  if (!subscription) {
    res.status(404);
    throw new Error('Email not found in newsletter subscriptions');
  }

  if (subscription.status === 'unsubscribed') {
    res.status(400);
    throw new Error('Email is already unsubscribed');
  }

  subscription.status = 'unsubscribed';
  subscription.unsubscribedAt = new Date();
  await subscription.save();

  res.json({
    message: 'Successfully unsubscribed from newsletter',
    email: subscription.email,
  });
});

// @desc    Get all subscribers (Admin only)
// @route   GET /api/newsletter/subscribers
// @access  Private/Admin
export const getSubscribers = asyncHandler(async (req, res) => {
  const { page = 1, limit = 50, status } = req.query;

  const query = {};
  if (status) {
    query.status = status;
  }

  const subscribers = await Newsletter.find(query)
    .sort({ subscribedAt: -1 })
    .limit(Number(limit))
    .skip((Number(page) - 1) * Number(limit));

  const total = await Newsletter.countDocuments(query);

  res.json({
    subscribers,
    page: Number(page),
    pages: Math.ceil(total / Number(limit)),
    total,
  });
});

