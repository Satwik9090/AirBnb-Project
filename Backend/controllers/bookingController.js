const db = require('../db');

// Create a new booking
const createBooking = async (req, res) => {
  try {
    const { listing_id, check_in, check_out, guests } = req.body;

    const guestId = req.user.id;

    // Validate required fields
    if (!listing_id || !check_in || !check_out || !guests) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all booking details.',
      });
    }

    const guestCount = Number(guests);
    const listingId = Number(listing_id);

    if (
      !Number.isInteger(listingId) ||
      listingId <= 0 ||
      !Number.isInteger(guestCount) ||
      guestCount < 1 ||
      guestCount > 8
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid listing or guest count.',
      });
    }

    // Validate dates
    const startDate = new Date(`${check_in}T00:00:00Z`);
    const endDate = new Date(`${check_out}T00:00:00Z`);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      startDate.toISOString().slice(0, 10) !== check_in ||
      endDate.toISOString().slice(0, 10) !== check_out ||
      endDate <= startDate
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please select valid check-in and check-out dates.',
      });
    }

    const today = new Date().toISOString().slice(0, 10);

    if (check_in < today) {
      return res.status(400).json({
        success: false,
        message: 'Check-in date cannot be in the past.',
      });
    }

    // Get listing price
    const [listings] = await db.query(
      'SELECT id, price FROM listings WHERE id = ?',
      [listingId],
    );

    if (listings.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found.',
      });
    }

    const pricePerNight = Number(listings[0].price);

    // Calculate number of nights
    const nights =
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);

    const totalPrice = nights * pricePerNight;

    // Check for overlapping bookings
    const [existingBookings] = await db.query(
      `SELECT id FROM bookings
       WHERE listing_id = ?
       AND status IN ('pending', 'confirmed')
       AND check_in < ?
       AND check_out > ?`,
      [listingId, check_out, check_in],
    );

    if (existingBookings.length > 0) {
      return res.status(409).json({
        success: false,
        message: 'This property is unavailable for the selected dates.',
      });
    }

    // Save booking
    const [result] = await db.query(
      `INSERT INTO bookings
       (listing_id, guest_id, check_in, check_out, guests, total_price)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [listingId, guestId, check_in, check_out, guestCount, totalPrice],
    );

    return res.status(201).json({
      success: true,
      message: 'Booking request submitted successfully.',
      booking: {
        id: result.insertId,
        listing_id: listingId,
        guest_id: guestId,
        check_in,
        check_out,
        guests: guestCount,
        total_price: totalPrice,
        status: 'pending',
      },
    });
  } catch (error) {
    console.error('Create booking error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to create booking.',
    });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const bookingId = Number(req.params.id);
    const { status } = req.body;
    const hostUserId = req.user.id;

    if (
      !Number.isInteger(bookingId) ||
      bookingId <= 0 ||
      !['confirmed', 'cancelled'].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid booking ID or status.',
      });
    }

    // Verify that this booking belongs to one of the host's listings
    const [bookings] = await db.query(
      `SELECT b.id
       FROM bookings b
       JOIN listings l ON b.listing_id = l.id
       JOIN hosts h ON l.host_id = h.id
       WHERE b.id = ?
       AND h.user_id = ?
       AND b.status = 'pending'`,
      [bookingId, hostUserId],
    );

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Booking request not found.',
      });
    }

    await db.query(
      `UPDATE bookings
       SET status = ?
       WHERE id = ?`,
      [status, bookingId],
    );

    return res.status(200).json({
      success: true,
      message: `Booking ${status} successfully.`,
    });
  } catch (error) {
    console.error('Update booking status error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to update booking status.',
    });
  }
};

const getHostBookingRequests = async (req, res) => {
  try {
    const hostUserId = req.user.id;

    const [requests] = await db.query(
      `SELECT
        b.id AS booking_id,
        b.check_in,
        b.check_out,
        b.guests,
        b.total_price,
        b.status,
        b.created_at,
        l.title AS listing_title,
        l.location,
        l.country,
        u.name AS guest_name,
        u.email AS guest_email
      FROM bookings b
      JOIN listings l ON b.listing_id = l.id
      JOIN hosts h ON l.host_id = h.id
      JOIN users u ON b.guest_id = u.id
      WHERE h.user_id = ?
      AND b.status = 'pending'
      ORDER BY b.created_at DESC`,
      [hostUserId],
    );

    return res.status(200).json({
      success: true,
      requests,
    });
  } catch (error) {
    console.error('Get host booking requests error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch booking requests.',
    });
  }
};

const getHostConfirmedBookings = async (req, res) => {
  try {
    const hostUserId = req.user.id;

    const [bookings] = await db.query(
      `SELECT
        b.id AS booking_id,
        b.check_in,
        b.check_out,
        b.guests,
        b.total_price,
        b.created_at,
        l.title AS listing_title,
        l.location,
        l.country,
        u.name AS guest_name,
        u.email AS guest_email
      FROM bookings b
      JOIN listings l ON b.listing_id = l.id
      JOIN hosts h ON l.host_id = h.id
      JOIN users u ON b.guest_id = u.id
      WHERE h.user_id = ?
      AND b.status = 'confirmed'
      ORDER BY b.created_at DESC`,
      [hostUserId]
    );

    return res.status(200).json({
      success: true,
      bookings,
    });
  } catch (error) {
    console.error('Get confirmed bookings error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to fetch confirmed bookings.',
    });
  }
};

module.exports = { createBooking, getHostBookingRequests, updateBookingStatus, getHostConfirmedBookings };
