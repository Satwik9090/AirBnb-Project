const express = require('express');

const router = express.Router();

const { becomeHost, getHostStatus } = require('../controllers/hostController');

const protect = require('../middleware/authMiddleware');

// Become a host (login required)
router.post('/become', protect, becomeHost);

// Check current user's host status (login required)
router.get('/me', protect, getHostStatus);

module.exports = router;
