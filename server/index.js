require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/places', require('./routes/places'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Morocco Discover API running' });
});

// MongoDB connection
app.use(async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGO_URI);
    }

    next();
  } catch (error) {
    console.error('MongoDB error:', error);
    res.status(500).json({ message: 'Database connection failed' });
  }
});

// Export Express app for Vercel
module.exports = app;