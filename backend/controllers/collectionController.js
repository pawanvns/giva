import Collection from '../models/Collection.js';

// @desc    Get all collections
// @route   GET /api/collections
// @access  Public
export const getCollections = async (req, res, next) => {
  try {
    const collections = await Collection.find().populate('products');
    res.json(collections);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single collection
// @route   GET /api/collections/:slug
// @access  Public
export const getCollection = async (req, res, next) => {
  try {
    const collection = await Collection.findOne({ slug: req.params.slug }).populate('products');

    if (!collection) {
      return res.status(404).json({ message: 'Collection not found' });
    }

    res.json(collection);
  } catch (error) {
    next(error);
  }
};

// @desc    Create collection
// @route   POST /api/collections
// @access  Private/Admin
export const createCollection = async (req, res, next) => {
  try {
    const collection = new Collection(req.body);
    const createdCollection = await collection.save();
    res.status(201).json(createdCollection);
  } catch (error) {
    next(error);
  }
};

