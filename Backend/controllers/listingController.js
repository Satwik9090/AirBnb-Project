const db = require('../db');
const uploadToCloudinary = require('../utils/uploadToCloudinary');
const cloudinary = require('../config/cloudinary');

// Get all public listings
const getAllListings = async (req, res) => {
  try {
    const [listings] = await db.query(
      'SELECT * FROM listings ORDER BY id DESC',
    );

    res.status(200).json({
      success: true,
      listings,
    });
  } catch (error) {
    console.error('Get all listings error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to fetch listings.',
    });
  }
};

// Get listings belonging to the logged-in host
const getMyListings = async (req, res) => {
  try {
    const [listings] = await db.query(
      `SELECT l.*
       FROM listings l
       INNER JOIN hosts h ON l.host_id = h.id
       WHERE h.user_id = ?
       ORDER BY l.id DESC`,
      [req.user.id],
    );

    res.status(200).json({
      success: true,
      listings,
    });
  } catch (error) {
    console.error('Get my listings error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to fetch your listings.',
    });
  }
};

// Create a new listing
const createListing = async (req, res) => {
  let uploadedImages = [];

  try {
    const { title, description, price, location, country } = req.body;

    const image1 = req.files?.img_url_1?.[0];
    const image2 = req.files?.img_url_2?.[0];

    if (!title || !description || !price || !location || !country) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields.',
      });
    }

    if (!image1) {
      return res.status(400).json({
        success: false,
        message: 'Please upload the first listing image.',
      });
    }

    if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid price.',
      });
    }

    const [hosts] = await db.query('SELECT id FROM hosts WHERE user_id = ?', [
      req.user.id,
    ]);

    if (hosts.length === 0) {
      return res.status(403).json({
        success: false,
        message: 'You must become a host before creating listings.',
      });
    }

    const uploadedImage1 = await uploadToCloudinary(image1.buffer);
    uploadedImages.push(uploadedImage1);

    let uploadedImage2 = null;

    if (image2) {
      uploadedImage2 = await uploadToCloudinary(image2.buffer);
      uploadedImages.push(uploadedImage2);
    }

    const [result] = await db.query(
      `INSERT INTO listings
       (
         host_id,
         img_url_1,
         img_url_2,
         img_public_id_1,
         img_public_id_2,
         title,
         description,
         price,
         location,
         country
       )
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        hosts[0].id,
        uploadedImage1.secure_url,
        uploadedImage2?.secure_url || null,
        uploadedImage1.public_id,
        uploadedImage2?.public_id || null,
        title,
        description,
        Number(price),
        location,
        country,
      ],
    );

    const [newListing] = await db.query('SELECT * FROM listings WHERE id = ?', [
      result.insertId,
    ]);

    res.status(201).json({
      success: true,
      message: 'Listing created successfully.',
      listing: newListing[0],
    });
  } catch (error) {
    console.error('Create listing error:', error);

    // Remove newly uploaded images if creation fails.
    for (const image of uploadedImages) {
      try {
        await cloudinary.uploader.destroy(image.public_id);
      } catch (cleanupError) {
        console.error('Cloudinary cleanup error:', cleanupError);
      }
    }

    res.status(500).json({
      success: false,
      message: 'Unable to create listing.',
    });
  }
};

// Update an existing listing
const updateListing = async (req, res) => {
  let newUploadedImages = [];

  try {
    const { title, description, price, location, country } = req.body;

    const image1 = req.files?.img_url_1?.[0];
    const image2 = req.files?.img_url_2?.[0];

    if (!title || !description || !price || !location || !country) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields.',
      });
    }

    if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid price.',
      });
    }

    const [existingListings] = await db.query(
      `SELECT l.*
       FROM listings l
       INNER JOIN hosts h ON l.host_id = h.id
       WHERE l.id = ? AND h.user_id = ?`,
      [req.params.id, req.user.id],
    );

    if (existingListings.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found or access denied.',
      });
    }

    const existingListing = existingListings[0];

    let imageUrl1 = existingListing.img_url_1;
    let imageUrl2 = existingListing.img_url_2;

    let publicId1 = existingListing.img_public_id_1;
    let publicId2 = existingListing.img_public_id_2;

    // Upload replacement for first image if provided.
    if (image1) {
      const uploadedImage1 = await uploadToCloudinary(image1.buffer);

      newUploadedImages.push(uploadedImage1);

      imageUrl1 = uploadedImage1.secure_url;
      publicId1 = uploadedImage1.public_id;
    }

    // Upload replacement for second image if provided.
    if (image2) {
      const uploadedImage2 = await uploadToCloudinary(image2.buffer);

      newUploadedImages.push(uploadedImage2);

      imageUrl2 = uploadedImage2.secure_url;
      publicId2 = uploadedImage2.public_id;
    }

    await db.query(
      `UPDATE listings
       SET
         img_url_1 = ?,
         img_url_2 = ?,
         img_public_id_1 = ?,
         img_public_id_2 = ?,
         title = ?,
         description = ?,
         price = ?,
         location = ?,
         country = ?
       WHERE id = ?`,
      [
        imageUrl1,
        imageUrl2,
        publicId1,
        publicId2,
        title,
        description,
        Number(price),
        location,
        country,
        req.params.id,
      ],
    );

    // Database update succeeded. Now remove replaced old images.
    if (image1 && existingListing.img_public_id_1) {
      try {
        await cloudinary.uploader.destroy(existingListing.img_public_id_1);
      } catch (cleanupError) {
        console.error('Old first image cleanup error:', cleanupError);
      }
    }

    if (image2 && existingListing.img_public_id_2) {
      try {
        await cloudinary.uploader.destroy(existingListing.img_public_id_2);
      } catch (cleanupError) {
        console.error('Old second image cleanup error:', cleanupError);
      }
    }

    const [updatedListing] = await db.query(
      'SELECT * FROM listings WHERE id = ?',
      [req.params.id],
    );

    res.status(200).json({
      success: true,
      message: 'Listing updated successfully.',
      listing: updatedListing[0],
    });
  } catch (error) {
    console.error('Update listing error:', error);

    // Remove new uploads if the update failed.
    for (const image of newUploadedImages) {
      try {
        await cloudinary.uploader.destroy(image.public_id);
      } catch (cleanupError) {
        console.error('New image cleanup error:', cleanupError);
      }
    }

    res.status(500).json({
      success: false,
      message: 'Unable to update listing.',
    });
  }
};

// Delete a listing
const deleteListing = async (req, res) => {
  try {
    const [existingListings] = await db.query(
      `SELECT l.*
       FROM listings l
       INNER JOIN hosts h ON l.host_id = h.id
       WHERE l.id = ? AND h.user_id = ?`,
      [req.params.id, req.user.id],
    );

    if (existingListings.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Listing not found or access denied.',
      });
    }

    const listing = existingListings[0];

    await db.query('DELETE FROM listings WHERE id = ?', [req.params.id]);

    // Delete associated Cloudinary images after the DB deletion.
    const publicIds = [listing.img_public_id_1, listing.img_public_id_2].filter(
      Boolean,
    );

    for (const publicId of publicIds) {
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (cleanupError) {
        console.error('Cloudinary deletion error:', cleanupError);
      }
    }

    res.status(200).json({
      success: true,
      message: 'Listing deleted successfully.',
    });
  } catch (error) {
    console.error('Delete listing error:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to delete listing.',
    });
  }
};

module.exports = {
  getAllListings,
  getMyListings,
  createListing,
  updateListing,
  deleteListing,
};
