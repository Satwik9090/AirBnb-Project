const express = require('express');
const router = express.Router();

const {
  getAllListings,
  getMyListings,
  createListing,
  updateListing,
  deleteListing,
} = require('../controllers/listingController');

const protect = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Receive two images
const uploadListingImages = upload.fields([
  { name: 'img_url_1', maxCount: 1 },
  { name: 'img_url_2', maxCount: 1 },
]);

// Public listings
router.get('/', getAllListings);

// Host dashboard listings
router.get('/my-listings', protect, getMyListings);

// Create listing with images
router.post('/', protect, uploadListingImages, createListing);

// Update listing with optional replacement images
router.put('/:id', protect, uploadListingImages, updateListing);

// Delete listing
router.delete('/:id', protect, deleteListing);

module.exports = router;
