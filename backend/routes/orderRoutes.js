import express from 'express';
import {
  createOrder,
  getOrderById,
  getMyOrders,
} from '../controllers/orderController.js';
import { protect, optionalAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

// Allow guest checkout - optional authentication
router.route('/').post(optionalAuth, createOrder);
router.route('/myorders').get(protect, getMyOrders);
router.route('/:id').get(protect, getOrderById);

export default router;

