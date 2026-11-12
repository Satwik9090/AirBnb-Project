const express = require('express');
const router = express.Router();

const {
  createBooking,
  getHostBookingRequests,
  updateBookingStatus,
  getHostConfirmedBookings,
} = require('../controllers/bookingController');

const protect = require('../middleware/authMiddleware');

// Guest submits a booking request
router.post('/', protect, createBooking);

// Host views pending booking requests
router.get('/host-requests', protect, getHostBookingRequests);

// Host accepts or rejects a booking request
router.put('/:id/status', protect, updateBookingStatus);

// Host views confirmed bookings
router.get('/host-confirmed', protect, getHostConfirmedBookings);

module.exports = router;
