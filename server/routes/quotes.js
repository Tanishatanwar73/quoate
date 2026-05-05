const express = require('express');
const rateLimit = require('express-rate-limit');
const Quote = require('../models/Quote');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

const quotesReadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests, please try again later' },
});

const quotesWriteLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests, please try again later' },
});

// GET /api/quotes - get all quotes (public)
router.get('/', quotesReadLimiter, async (req, res) => {
  try {
    const quotes = await Quote.find()
      .populate('createdBy', 'username')
      .sort({ createdAt: -1 });
    res.json(quotes);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/quotes - create a quote (authenticated)
router.post('/', quotesWriteLimiter, authMiddleware, async (req, res) => {
  try {
    const { text, author } = req.body;
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ message: 'Quote text is required' });
    }
    const quote = await Quote.create({
      text: text.trim(),
      author: typeof author === 'string' && author.trim() ? author.trim() : 'Anonymous',
      createdBy: req.userId,
    });
    const populated = await quote.populate('createdBy', 'username');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
