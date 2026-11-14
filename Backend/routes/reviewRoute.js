const express = require('express');
const router = express.Router();

const {
  createReview,
  getListingReviews,
  getReviewableBookings,
} = require('../controllers/reviewController');

const protect = require('../middleware/authMiddleware');

// Submit a review
router.post('/', protect, createReview);

// Get all reviews for a listing (public)
router.get('/:listingId', getListingReviews);

// Get eligible bookings for the logged-in guest
router.get('/:listingId/eligible-bookings', protect, getReviewableBookings);

module.exports = router;
