const express = require('express');
const router = express.Router();
const Place = require('../models/Place');
const auth = require('../middleware/auth');

// GET all places with filters
router.get('/', async (req, res) => {
  try {
    const { city, category, mood, priceRange, search, lat, lng, radius = 20 } = req.query;
    const filter = {};

    if (city) filter.city = new RegExp(city, 'i');
    if (category) filter.category = category;
    if (mood) filter.mood = { $in: [mood] };
    if (priceRange) filter.priceRange = priceRange;
    if (search) {
      filter.$or = [
        { name: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    let places = await Place.find(filter).select('-reviews').sort({ rating: -1 });

    // Filter by distance if lat/lng provided
    if (lat && lng) {
      const userLat = parseFloat(lat);
      const userLng = parseFloat(lng);
      places = places.filter(p => {
        const dist = getDistance(userLat, userLng, p.location.lat, p.location.lng);
        p._doc = { ...p._doc, distance: Math.round(dist) };
        return dist <= parseFloat(radius);
      });
      places.sort((a, b) => (a._doc?.distance || 0) - (b._doc?.distance || 0));
    }

    res.json(places);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single place
router.get('/:id', async (req, res) => {
  try {
    const place = await Place.findById(req.params.id).populate('reviews.user', 'username');
    if (!place) return res.status(404).json({ message: 'Place not found' });
    res.json(place);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST add review
router.post('/:id/reviews', auth, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const place = await Place.findById(req.params.id);
    if (!place) return res.status(404).json({ message: 'Place not found' });

    place.reviews.push({ user: req.user.id, username: req.user.username, rating, comment });
    const total = place.reviews.reduce((sum, r) => sum + r.rating, 0);
    place.rating = +(total / place.reviews.length).toFixed(1);
    place.reviewCount = place.reviews.length;
    await place.save();
    res.json({ message: 'Review added', rating: place.rating });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Haversine distance in km
function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function toRad(deg) { return deg * (Math.PI / 180); }

module.exports = router;
