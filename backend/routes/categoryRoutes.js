import express from 'express';
import {
  getCategories,
  getCategory,
  createCategory,
} from '../controllers/categoryController.js';

const router = express.Router();

router.route('/').get(getCategories).post(createCategory);
router.route('/:slug').get(getCategory);

export default router;

