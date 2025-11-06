import express from 'express';
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  addAddress,
  updateAddress,
  deleteAddress,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
// Add GET handler to provide helpful message
router.get('/register', (req, res) => {
  res.status(405).json({
    message: 'Method not allowed. Use POST to register a new user.',
    endpoint: 'POST /api/users/register',
    example: {
      method: 'POST',
      url: '/api/users/register',
      body: {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        phone: '1234567890' // optional
      }
    }
  });
});

router.post('/register', registerUser);

// Add GET handler for login endpoint too
router.get('/login', (req, res) => {
  res.status(405).json({
    message: 'Method not allowed. Use POST to login.',
    endpoint: 'POST /api/users/login',
    example: {
      method: 'POST',
      url: '/api/users/login',
      body: {
        email: 'john@example.com',
        password: 'password123'
      }
    }
  });
});

router.post('/login', loginUser);

// Protected routes
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);
router.post('/addresses', protect, addAddress);
router.put('/addresses/:addressId', protect, updateAddress);
router.delete('/addresses/:addressId', protect, deleteAddress);

export default router;

