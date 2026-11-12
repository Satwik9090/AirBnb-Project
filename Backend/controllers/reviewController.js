const db = require('../db');

// Submit a review
const createReview = async (req, res) => {
  try {
    const guestId = req.user.id;
    const { booking_id, rating, comment } = req.body;

    // Validate input
    if (!booking_id || !rating) {
      return res.status(400).json({
        success: false,
        message: 'Booking ID and rating are required.',
      });
    }

    if (!Number.isInteger(Number(rating)) || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5.',
      });
    }

    // Check whether the booking belongs to this guest
    const [bookings] = await db.execute(
      `SELECT id, listing_id, status, check_out
       FROM bookings
       WHERE id = ? AND guest_id = ?`,
      [booking_id, guestId],
    );

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found.',
      });
    }

    const booking = bookings[0];

    // Only confirmed bookings can receive reviews
    if (booking.status !== 'confirmed') {
      return res.status(400).json({
        success: false,
        message: 'Only confirmed bookings can be reviewed.',
      });
    }

    // Check whether checkout date has passed
    if (new Date(booking.check_out) >= new Date(new Date().toDateString())) {
      return res.status(400).json({
        success: false,
        message: 'You can review this booking after checkout.',
      });
    }

    // Prevent duplicate reviews
    const [existingReviews] = await db.execute(
      'SELECT id FROM reviews WHERE booking_id = ?',
      [booking_id],
    );

    if (existingReviews.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this booking.',
      });
    }

    // Save review
    await db.execute(
      `INSERT INTO reviews
       (booking_id, listing_id, guest_id, rating, comment)
       VALUES (?, ?, ?, ?, ?)`,
      [booking_id, booking.listing_id, guestId, rating, comment || null],
    );

    return res.status(201).json({
      success: true,
      message: 'Review submitted successfully!',
    });
  } catch (error) {
    console.error('Create review error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to submit review.',
    });
  }
};

// Get all reviews for a listing
const getListingReviews = async (req, res) => {
  try {
    const { listingId } = req.params;

    if (!Number.isInteger(Number(listingId)) || Number(listingId) < 1) {
      return res.status(400).json({
        success: false,
        message: 'Invalid listing ID.',
      });
    }

    const [reviews] = await db.execute(
      `SELECT
        r.id,
        r.rating,
        r.comment,
        r.created_at,
        u.name AS guest_name
       FROM reviews r
       JOIN users u ON r.guest_id = u.id
       WHERE r.listing_id = ?
       ORDER BY r.created_at DESC`,
      [listingId],
    );

    return res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error('Get listing reviews error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch reviews.',
    });
  }
};

// Get bookings that the logged-in guest can review
const getReviewableBookings = async (req, res) => {
  try {
    const guestId = req.user.id;
    const { listingId } = req.params;

    const [bookings] = await db.execute(
      `SELECT
        b.id AS booking_id,
        b.check_in,
        b.check_out,
        b.total_price
       FROM bookings b
       LEFT JOIN reviews r ON b.id = r.booking_id
       WHERE b.listing_id = ?
       AND b.guest_id = ?
       AND b.status = 'confirmed'
       AND b.check_out < CURDATE()
       AND r.id IS NULL
       ORDER BY b.check_out DESC`,
      [listingId, guestId],
    );

    return res.status(200).json({
      success: true,
      bookings,
    });
  } catch (error) {
    console.error('Get reviewable bookings error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch reviewable bookings.',
    });
  }
};

module.exports = { createReview, getListingReviews, getReviewableBookings };
