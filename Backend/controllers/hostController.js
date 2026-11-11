const db = require('../db');

// BECOME A HOST

const becomeHost = async (req, res) => {
  try {
    const userId = req.user.id;

    // Create a host record, or retrieve the existing one.
    // The UNIQUE constraint on user_id prevents duplicates.
    const [result] = await db.execute(
      `INSERT INTO hosts (user_id)
       VALUES (?)
       ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)`,
      [userId],
    );

    return res.status(200).json({
      success: true,
      message: 'You are now a host!',
      host: {
        id: result.insertId,
        user_id: userId,
      },
    });
  } catch (error) {
    console.error('Become host error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to become a host',
    });
  }
};

// GET CURRENT USER HOST STATUS

const getHostStatus = async (req, res) => {
  try {
    const userId = req.user.id;

    const [hosts] = await db.execute(
      'SELECT id, user_id, created_at FROM hosts WHERE user_id = ?',
      [userId],
    );

    return res.status(200).json({
      success: true,
      isHost: hosts.length > 0,
      host: hosts.length > 0 ? hosts[0] : null,
    });
  } catch (error) {
    console.error('Get host status error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve host status',
    });
  }
};

module.exports = {
  becomeHost,
  getHostStatus,
};
