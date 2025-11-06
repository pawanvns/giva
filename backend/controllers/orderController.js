import asyncHandler from 'express-async-handler';
import Order from '../models/Order.js';
import Product from '../models/Product.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
export const createOrder = asyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    subtotal,
    discount,
    shippingPrice,
    totalPrice,
  } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  }

  // Calculate prices from products
  let calculatedSubtotal = 0;
  for (const item of orderItems) {
    const product = await Product.findById(item.product);
    if (product) {
      calculatedSubtotal += product.price * item.quantity;
      item.price = product.price;
    }
  }

  const order = new Order({
    user: req.user?._id || null, // Can be null for guest checkout
    orderItems,
    shippingAddress,
    paymentMethod,
    subtotal: calculatedSubtotal,
    discount: discount || 0,
    shippingPrice: shippingPrice || 0,
    totalPrice: calculatedSubtotal - (discount || 0) + (shippingPrice || 0),
  });

  const createdOrder = await order.save();
  res.status(201).json(createdOrder);
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate('user', 'name email')
    .populate('orderItems.product');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  // Check if order belongs to user
  if (order.user._id.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.json(order);
});

// @desc    Get user orders
// @route   GET /api/orders/myorders
// @access  Private
export const getMyOrders = asyncHandler(async (req, res) => {
  try {
    // Check if user is authenticated
    if (!req.user) {
      res.status(401);
      throw new Error('Not authorized');
    }

    const userId = req.user._id || req.user.id;
    
    if (!userId) {
      res.status(401);
      throw new Error('User ID not found');
    }

    console.log('Fetching orders for user ID:', userId);
    console.log('User object:', JSON.stringify(req.user, null, 2));

    // Find orders for this user
    const orders = await Order.find({ user: userId })
      .populate({
        path: 'orderItems.product',
        select: 'title slug images price',
        strictPopulate: false,
      })
      .sort({ createdAt: -1 })
      .lean(); // Use lean() for better performance

    console.log(`Found ${orders.length} orders`);

    // Process orders and filter out invalid items
    const validOrders = orders
      .map((order) => {
        // Filter out order items with null or missing products
        const validItems = (order.orderItems || []).filter((item) => {
          return item.product && item.product !== null && typeof item.product === 'object';
        });

        // Only return order if it has valid items
        if (validItems.length === 0) {
          return null;
        }

        return {
          ...order,
          orderItems: validItems,
        };
      })
      .filter((order) => order !== null); // Remove null orders

    console.log(`Returning ${validOrders.length} valid orders`);

    res.json(validOrders);
  } catch (error) {
    console.error('Error in getMyOrders:', error);
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    if (error.stack) {
      console.error('Error stack:', error.stack);
    }
    
    // If error already has status, use it, otherwise set to 500
    if (!res.statusCode || res.statusCode === 200) {
      res.status(500);
    }
    
    throw error; // Let asyncHandler handle it
  }
});

