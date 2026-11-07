const db = require('../db');

// Controller to get all listings
const getAllListings = async (req, res) => {
  try {
    // Fetch all listings from MySQL database
    const [listings] = await db.query('SELECT * FROM listings');

    // Send listings to frontend
    res.status(200).json({
      success: true,
      listings: listings,
    });
  } catch (error) {
    console.error('Error fetching listings:', error);

    res.status(500).json({
      success: false,
      message: 'Failed to fetch listings',
    });
  }
};

// Export controller
module.exports = {
  getAllListings,
};
