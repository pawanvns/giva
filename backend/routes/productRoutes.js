import express from 'express';
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/productController.js';

const router = express.Router();

router.route('/').get(getProducts).post(createProduct);
router.route('/:slug').get(getProduct);
router.route('/:id').put(updateProduct).delete(deleteProduct);

export default router;

