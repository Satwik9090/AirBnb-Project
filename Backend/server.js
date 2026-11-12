require('dotenv').config();

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const authRoutes = require('./routes/userRoutes');
const listingRoute = require('./routes/listingRoute');
const hostRoutes = require('./routes/hostRoute');
const bookingRoute = require('./routes/bookingRoute');
const reviewRoute = require('./routes/reviewRoute');

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

// Parse JSON
app.use(express.json({ limit: '10kb' }));

// Parse cookies
app.use(cookieParser());

// Rate limiter for authentication endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many attempts. Please try again later.',
  },
});

// Routes
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/listings', listingRoute);
app.use('/api/hosts', hostRoutes);
app.use('/api/bookings', bookingRoute);
app.use('/api/reviews', reviewRoute);

// Home route
app.get('/', (req, res) => {
  res.send('Authentication API is running');
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
