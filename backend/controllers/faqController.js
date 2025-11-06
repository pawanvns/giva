import FAQ from '../models/FAQ.js';

// @desc    Get all FAQs
// @route   GET /api/faqs
// @access  Public
export const getFAQs = async (req, res, next) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    const faqs = await FAQ.find(query).sort({ order: 1 });
    res.json(faqs);
  } catch (error) {
    next(error);
  }
};

// @desc    Create FAQ
// @route   POST /api/faqs
// @access  Private/Admin
export const createFAQ = async (req, res, next) => {
  try {
    const faq = new FAQ(req.body);
    const createdFAQ = await faq.save();
    res.status(201).json(createdFAQ);
  } catch (error) {
    next(error);
  }
};

