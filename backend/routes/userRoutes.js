import express from 'express';

// User routes for future authentication implementation
const router = express.Router();

router.route('/register').post((req, res) => {
  res.json({ message: 'User registration - Coming soon' });
});

router.route('/login').post((req, res) => {
  res.json({ message: 'User login - Coming soon' });
});

export default router;

