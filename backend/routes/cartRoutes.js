import express from 'express';

// Cart is handled client-side with localStorage
// This route is for future server-side cart implementation
const router = express.Router();

router.route('/').get((req, res) => {
  res.json({ message: 'Cart API - Client-side cart implementation' });
});

export default router;

