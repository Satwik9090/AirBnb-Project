const express = require('express');

const router = express.Router();

const {
  signup,
  login,
  logout,
  getMe,
} = require('../controllers/userController');

const protect = require('../middleware/authMiddleware');

// Public routes
router.post('/signup', signup);
router.post('/login', login);

// Logout
router.post('/logout', logout);

// Protected route
router.get('/me', protect, getMe);

module.exports = router;
