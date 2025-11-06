import Order from '../models/Order.js';
import Product from '../models/Product.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
export const createOrder = async (req, res, next) => {
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      subtotal,
      discount,
      shippingPrice,
      totalPrice,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' });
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
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email').populate('orderItems.product');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
};

// @desc    Get user orders
// @route   GET /api/orders/myorders
// @access  Private
export const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('orderItems.product');
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

