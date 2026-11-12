const express = require('express');
const router = express.Router();

const {
  createReview,
  getListingReviews,
} = require('../controllers/reviewController');

const protect = require('../middleware/authMiddleware');

// Submit a review (only logged-in guests)
router.post('/', protect, createReview);

// Get all reviews for a listing
router.get('/listings/:listingId', getListingReviews);

module.exports = router;
