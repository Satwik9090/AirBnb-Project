const express = require('express');

const router = express.Router();

// Import controller
const { getAllListings } = require('../controllers/listingController');

// GET all listings
router.get('/', getAllListings);

// Export router
module.exports = router;
