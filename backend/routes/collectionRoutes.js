import express from 'express';
import {
  getCollections,
  getCollection,
  createCollection,
} from '../controllers/collectionController.js';

const router = express.Router();

router.route('/').get(getCollections).post(createCollection);
router.route('/:slug').get(getCollection);

export default router;

