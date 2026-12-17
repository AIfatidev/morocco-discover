const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  username: String,
  rating: { type: Number, min: 1, max: 5 },
  comment: String,
  createdAt: { type: Date, default: Date.now }
});

const placeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  category: {
    type: String,
    enum: ['cafe', 'restaurant', 'beach', 'park', 'mall', 'attraction', 'coworking', 'entertainment'],
    required: true
  },
  description: String,
  address: String,
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  images: [String],
  openingHours: String,
  priceRange: { type: String, enum: ['free', 'budget', 'moderate', 'expensive'], default: 'moderate' },
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
  reviews: [reviewSchema],
  mood: [{ type: String, enum: ['chill', 'work', 'family', 'friends'] }],
  tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('Place', placeSchema);
