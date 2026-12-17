const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get user favorites
router.get('/favorites', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate('favorites');
    res.json(user.favorites);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Toggle favorite
router.post('/favorites/:placeId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const placeId = req.params.placeId;
    const idx = user.favorites.indexOf(placeId);
    if (idx === -1) {
      user.favorites.push(placeId);
    } else {
      user.favorites.splice(idx, 1);
    }
    await user.save();
    res.json({ favorites: user.favorites });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
