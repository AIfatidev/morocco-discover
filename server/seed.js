require('dotenv').config();
const mongoose = require('mongoose');
const Place = require('./models/Place');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/morocco-discover';

const places = [
  // Agadir
  { name: 'Agadir Beach', city: 'Agadir', category: 'beach', description: 'The famous long sandy beach of Agadir, one of the best in Morocco.', location: { lat: 30.4202, lng: -9.5982 }, priceRange: 'free', rating: 4.7, reviewCount: 342, mood: ['chill', 'family', 'friends'], tags: ['beach', 'swimming', 'sunset'], openingHours: 'Open 24h', images: ['https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Agadir_beach.jpg/1280px-Agadir_beach.jpg'] },
  { name: 'Café de France Agadir', city: 'Agadir', category: 'cafe', description: 'A classic Moroccan café with great ocean views and mint tea.', location: { lat: 30.4278, lng: -9.5981 }, priceRange: 'budget', rating: 4.2, reviewCount: 89, mood: ['chill', 'friends'], tags: ['tea', 'wifi', 'ocean view'], openingHours: '7:00 - 23:00', images: [] },
  { name: 'Souss Massa National Park', city: 'Agadir', category: 'park', description: 'A stunning nature reserve with flamingos, dunes, and diverse wildlife.', location: { lat: 30.2167, lng: -9.6667 }, priceRange: 'budget', rating: 4.5, reviewCount: 120, mood: ['family', 'chill'], tags: ['nature', 'birds', 'flamingos'], openingHours: '8:00 - 18:00', images: [] },
  { name: 'Tikida Beach Resort', city: 'Agadir', category: 'entertainment', description: 'A top resort with entertainment, pools and beach access.', location: { lat: 30.3897, lng: -9.5945 }, priceRange: 'expensive', rating: 4.6, reviewCount: 200, mood: ['family', 'friends'], tags: ['pool', 'resort', 'luxury'], openingHours: 'Open 24h', images: [] },
  { name: 'Marina d\'Agadir', city: 'Agadir', category: 'attraction', description: 'A lively marina with restaurants, shops and a vibrant evening atmosphere.', location: { lat: 30.4167, lng: -9.6000 }, priceRange: 'moderate', rating: 4.3, reviewCount: 178, mood: ['friends', 'family'], tags: ['marina', 'shopping', 'restaurants'], openingHours: '10:00 - 00:00', images: [] },

  // Marrakech
  { name: 'Jemaa el-Fna', city: 'Marrakech', category: 'attraction', description: 'The iconic main square of Marrakech, a UNESCO heritage site buzzing with life.', location: { lat: 31.6258, lng: -7.9891 }, priceRange: 'free', rating: 4.8, reviewCount: 5420, mood: ['friends', 'family'], tags: ['market', 'food', 'culture', 'iconic'], openingHours: 'Open 24h', images: [] },
  { name: 'Jardin Majorelle', city: 'Marrakech', category: 'park', description: 'Famous garden designed by French painter Jacques Majorelle, now owned by Yves Saint Laurent.', location: { lat: 31.6416, lng: -8.0033 }, priceRange: 'moderate', rating: 4.6, reviewCount: 3100, mood: ['chill', 'family'], tags: ['garden', 'art', 'design', 'iconic'], openingHours: '8:00 - 18:00', images: [] },
  { name: 'Café de la Poste', city: 'Marrakech', category: 'cafe', description: 'Colonial-style café with a beautiful terrace, perfect for brunch.', location: { lat: 31.6291, lng: -8.0083 }, priceRange: 'moderate', rating: 4.4, reviewCount: 620, mood: ['chill', 'work'], tags: ['brunch', 'terrace', 'wifi'], openingHours: '8:00 - 22:00', images: [] },
  { name: 'Carre Eden Mall', city: 'Marrakech', category: 'mall', description: 'Modern shopping mall with international and local brands.', location: { lat: 31.6295, lng: -8.0113 }, priceRange: 'moderate', rating: 4.0, reviewCount: 440, mood: ['family', 'friends'], tags: ['shopping', 'cinema', 'food court'], openingHours: '10:00 - 22:00', images: [] },

  // Casablanca
  { name: 'Hassan II Mosque', city: 'Casablanca', category: 'attraction', description: 'The largest mosque in Africa, a masterpiece of Moroccan architecture overlooking the Atlantic.', location: { lat: 33.6084, lng: -7.6326 }, priceRange: 'budget', rating: 4.9, reviewCount: 8700, mood: ['family', 'chill'], tags: ['mosque', 'architecture', 'ocean', 'iconic'], openingHours: '9:00 - 17:00', images: [] },
  { name: 'La Sqala Restaurant', city: 'Casablanca', category: 'restaurant', description: 'Traditional Moroccan cuisine inside a 18th-century fortified bastion.', location: { lat: 33.6042, lng: -7.6190 }, priceRange: 'moderate', rating: 4.5, reviewCount: 980, mood: ['friends', 'family'], tags: ['moroccan food', 'tagine', 'historic'], openingHours: '12:00 - 23:00', images: [] },
  { name: 'Morocco Mall', city: 'Casablanca', category: 'mall', description: 'One of Africa\'s largest malls with over 700 shops, an aquarium and entertainment.', location: { lat: 33.5622, lng: -7.6556 }, priceRange: 'moderate', rating: 4.3, reviewCount: 2300, mood: ['family', 'friends'], tags: ['shopping', 'aquarium', 'cinema', 'food'], openingHours: '10:00 - 22:00', images: [] },
  { name: 'Ain Diab Corniche', city: 'Casablanca', category: 'beach', description: 'The glamorous coastal strip of Casablanca with beach clubs and restaurants.', location: { lat: 33.5842, lng: -7.6805 }, priceRange: 'moderate', rating: 4.2, reviewCount: 1450, mood: ['friends', 'chill'], tags: ['beach', 'nightlife', 'restaurants'], openingHours: 'Open 24h', images: [] },

  // Rabat
  { name: 'Kasbah of the Udayas', city: 'Rabat', category: 'attraction', description: 'A UNESCO-listed kasbah at the mouth of the Bou Regreg River, with blue and white streets.', location: { lat: 34.0348, lng: -6.8406 }, priceRange: 'free', rating: 4.7, reviewCount: 1890, mood: ['chill', 'family'], tags: ['history', 'culture', 'blue streets', 'iconic'], openingHours: 'Open 24h', images: [] },
  { name: 'Mohammed V Avenue Cafés', city: 'Rabat', category: 'cafe', description: 'A collection of charming French-colonial era cafés in the heart of Rabat.', location: { lat: 34.0136, lng: -6.8326 }, priceRange: 'budget', rating: 4.1, reviewCount: 340, mood: ['work', 'chill'], tags: ['coffee', 'wifi', 'colonial', 'architecture'], openingHours: '7:00 - 22:00', images: [] },
  { name: 'Ryad Coworking Rabat', city: 'Rabat', category: 'coworking', description: 'A stylish coworking space inside a restored riad in central Rabat.', location: { lat: 34.0209, lng: -6.8378 }, priceRange: 'moderate', rating: 4.4, reviewCount: 89, mood: ['work'], tags: ['wifi', 'quiet', 'desk', 'coffee'], openingHours: '8:00 - 20:00', images: [] },

  // Tangier
  { name: 'Cap Spartel', city: 'Tangier', category: 'attraction', description: 'The northwestern tip of Africa where the Atlantic meets the Mediterranean.', location: { lat: 35.7914, lng: -5.9247 }, priceRange: 'free', rating: 4.6, reviewCount: 770, mood: ['chill', 'family'], tags: ['lighthouse', 'ocean', 'nature', 'views'], openingHours: 'Open 24h', images: [] },
  { name: 'Café Hafa', city: 'Tangier', category: 'cafe', description: 'The legendary terraced café perched on Tangier\'s cliffs, frequented by the Beat Generation writers.', location: { lat: 35.7826, lng: -5.8307 }, priceRange: 'budget', rating: 4.5, reviewCount: 540, mood: ['chill', 'friends'], tags: ['legendary', 'sea view', 'mint tea', 'history'], openingHours: '9:00 - 20:00', images: [] },

  // Fes
  { name: 'Fes el-Bali Medina', city: 'Fes', category: 'attraction', description: 'The world\'s largest car-free urban area and a UNESCO World Heritage Site.', location: { lat: 34.0636, lng: -4.9740 }, priceRange: 'free', rating: 4.8, reviewCount: 4200, mood: ['family', 'friends'], tags: ['medina', 'history', 'culture', 'tanneries'], openingHours: 'Open 24h', images: [] },
  { name: 'Chouara Tannery View Café', city: 'Fes', category: 'cafe', description: 'Rooftop café with a stunning view over the famous Chouara leather tanneries.', location: { lat: 34.0654, lng: -4.9730 }, priceRange: 'budget', rating: 4.3, reviewCount: 880, mood: ['chill', 'friends'], tags: ['tannery', 'rooftop', 'leather', 'views'], openingHours: '9:00 - 19:00', images: [] },

  // Essaouira
  { name: 'Essaouira Beach', city: 'Essaouira', category: 'beach', description: 'A vast Atlantic beach famous for windsurfing, kitesurfing and sunset views.', location: { lat: 31.5085, lng: -9.7673 }, priceRange: 'free', rating: 4.6, reviewCount: 1560, mood: ['chill', 'friends', 'family'], tags: ['windsurfing', 'sunset', 'kite', 'beach'], openingHours: 'Open 24h', images: [] }
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  await Place.deleteMany({});
  await Place.insertMany(places);
  console.log(`✅ Seeded ${places.length} places successfully`);
  mongoose.disconnect();
}

seed().catch(console.error);
