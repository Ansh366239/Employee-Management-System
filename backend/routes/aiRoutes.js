/**
 * AI Routes
 * Defines API endpoints for AI-powered analytics and recommendations
 * All routes are protected by JWT authentication
 */
const express = require('express');
const router = express.Router();
const {
  getRecommendations,
  getRankings,
  getFeedback,
} = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/ai/recommend
// @desc    Get AI promotion/training recommendations
// @access  Protected
router.post('/recommend', protect, getRecommendations);

// @route   POST /api/ai/rank
// @desc    Get AI employee rankings
// @access  Protected
router.post('/rank', protect, getRankings);

// @route   POST /api/ai/feedback
// @desc    Get AI performance feedback for an employee
// @access  Protected
router.post('/feedback', protect, getFeedback);

module.exports = router;
