const CATEGORY_PROFESSIONAL_IMAGES = {
  cafe: [
    '/professional-images/cafe-1.jpg',
    '/professional-images/cafe-2.jpg',
    '/professional-images/cafe-3.jpg',
  ],
  restaurant: [
    '/professional-images/restaurant-1.jpg',
    '/professional-images/restaurant-2.jpg',
    '/professional-images/restaurant-3.jpg',
  ],
  hotel: [
    '/professional-images/hotel-1.jpg',
    '/professional-images/hotel-2.jpg',
    '/professional-images/hotel-3.jpg',
  ],
  beach: [
    '/professional-images/beach-1.jpg',
    '/professional-images/beach-2.jpg',
    '/professional-images/beach-3.jpg',
  ],
  park: [
    '/professional-images/park-1.jpg',
    '/professional-images/park-2.jpg',
    '/professional-images/park-3.jpg',
  ],
  parking: [
    '/professional-images/parking-1.jpg',
    '/professional-images/parking-2.jpg',
    '/professional-images/parking-3.jpg',
  ],
  mall: [
    '/professional-images/mall-1.jpg',
    '/professional-images/mall-2.jpg',
    '/professional-images/mall-3.jpg',
  ],
  attraction: [
    '/professional-images/attraction-1.jpg',
    '/professional-images/attraction-2.jpg',
    '/professional-images/attraction-3.jpg',
  ],
  fastfood: [
    '/professional-images/fastfood-1.jpg',
    '/professional-images/fastfood-2.jpg',
    '/professional-images/fastfood-3.jpg',
  ],
};

const CATEGORY_FALLBACK_IMAGES = {
  cafe: '/category-images/cafe.svg',
  restaurant: '/category-images/restaurant.svg',
  hotel: '/category-images/hotel.svg',
  beach: '/category-images/beach.svg',
  park: '/category-images/park.svg',
  parking: '/category-images/parking.svg',
  mall: '/category-images/mall.svg',
  attraction: '/category-images/attraction.svg',
  fastfood: '/category-images/fastfood.svg',
};

function stableIndex(value, length) {
  const text = String(value || '');
  let hash = 0;

  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  }

  return length ? hash % length : 0;
}

export function getPlaceImage(place) {
  const images = CATEGORY_PROFESSIONAL_IMAGES[place?.category] || CATEGORY_PROFESSIONAL_IMAGES.attraction;
  const seed = `${place?.city || ''}|${place?.category || ''}|${place?._id || place?.name || ''}`;
  return images[stableIndex(seed, images.length)];
}

export function getCategoryFallbackImage(category) {
  return CATEGORY_FALLBACK_IMAGES[category] || CATEGORY_FALLBACK_IMAGES.attraction;
}
