export const CATEGORY_LABELS = {
  fr: {
    cafe: 'Café',
    restaurant: 'Restaurant',
    hotel: 'Hôtel',
    beach: 'Plage',
    park: 'Parc',
    parking: 'Parking',
    mall: 'Mall',
    attraction: 'Attraction',
    fastfood: 'Fast food',
  },
  en: {
    cafe: 'Cafe',
    restaurant: 'Restaurant',
    hotel: 'Hotel',
    beach: 'Beach',
    park: 'Park',
    parking: 'Parking',
    mall: 'Mall',
    attraction: 'Attraction',
    fastfood: 'Fast food',
  },
  ar: {
    cafe: 'مقهى',
    restaurant: 'مطعم',
    hotel: 'فندق',
    beach: 'شاطئ',
    park: 'حديقة',
    parking: 'موقف سيارات',
    mall: 'مركز تجاري',
    attraction: 'معلم سياحي',
    fastfood: 'وجبات سريعة',
  },
};

export const MOOD_LABELS = {
  fr: { chill: 'Calme', work: 'Travail', family: 'Famille', friends: 'Amis' },
  en: { chill: 'Chill', work: 'Work', family: 'Family', friends: 'Friends' },
  ar: { chill: 'هادئ', work: 'عمل', family: 'عائلي', friends: 'أصدقاء' },
};

const CATEGORY_DESCRIPTIONS = {
  fr: {
    cafe: city => `Un café à ${city} adapté aux pauses, aux discussions et au travail léger.`,
    restaurant: city => `Un restaurant à ${city} pour découvrir une cuisine locale ou internationale.`,
    hotel: city => `Un hôtel à ${city} avec des services pensés pour un séjour confortable.`,
    beach: city => `Une plage à ${city} pour se promener, se détendre et profiter de l'océan.`,
    park: city => `Un parc à ${city} idéal pour une sortie calme, en famille ou entre amis.`,
    parking: city => `Un parking à ${city} pratique pour accéder rapidement aux lieux proches.`,
    mall: city => `Un centre commercial à ${city} avec boutiques, cafés et services utiles.`,
    attraction: city => `Une attraction à ${city} à visiter pour mieux découvrir la ville.`,
    fastfood: city => `Une adresse fast food à ${city} pour manger vite avec un budget simple.`,
  },
  en: {
    cafe: city => `A cafe in ${city} for breaks, conversations, and light work sessions.`,
    restaurant: city => `A restaurant in ${city} for local or international food experiences.`,
    hotel: city => `A hotel in ${city} with services designed for a comfortable stay.`,
    beach: city => `A beach in ${city} for walking, relaxing, and enjoying the ocean.`,
    park: city => `A park in ${city} for a quiet family or friends outing.`,
    parking: city => `A practical parking spot in ${city} for easy access to nearby places.`,
    mall: city => `A mall in ${city} with shops, cafes, and useful services.`,
    attraction: city => `An attraction in ${city} worth visiting to discover the city better.`,
    fastfood: city => `A fast food spot in ${city} for a quick and simple-budget meal.`,
  },
  ar: {
    cafe: city => `مقهى في ${city} مناسب للاستراحة والدردشة والعمل الخفيف.`,
    restaurant: city => `مطعم في ${city} لتجربة أطباق محلية أو عالمية.`,
    hotel: city => `فندق في ${city} بخدمات تساعد على إقامة مريحة.`,
    beach: city => `شاطئ في ${city} مناسب للمشي والاسترخاء والاستمتاع بالبحر.`,
    park: city => `حديقة في ${city} مناسبة لخروج هادئ مع العائلة أو الأصدقاء.`,
    parking: city => `موقف سيارات في ${city} يسهل الوصول إلى الأماكن القريبة.`,
    mall: city => `مركز تجاري في ${city} يضم متاجر ومقاهي وخدمات مفيدة.`,
    attraction: city => `معلم سياحي في ${city} يستحق الزيارة لاكتشاف المدينة أكثر.`,
    fastfood: city => `مكان وجبات سريعة في ${city} لأكل سريع وبميزانية بسيطة.`,
  },
};

export const REVIEW_BANK = {
  fr: {
    cafe: [
      { username: 'Imane B.', city: 'Rabat', rating: 5, comment: 'Café calme pour travailler, wifi stable et service très gentil.' },
      { username: 'Youssef A.', city: 'Casablanca', rating: 4, comment: 'Bon café, terrasse agréable et prix corrects pour une pause rapide.' },
    ],
    restaurant: [
      { username: 'Sara L.', city: 'Marrakech', rating: 5, comment: 'Très bonne adresse pour une sortie en famille, plats marocains bien présentés.' },
      { username: 'Mehdi R.', city: 'Fès', rating: 4, comment: 'Service rapide, portions généreuses et ambiance chaleureuse le soir.' },
    ],
    hotel: [
      { username: 'Omar T.', city: 'Agadir', rating: 4, comment: 'Chambre propre, accueil professionnel et emplacement pratique.' },
      { username: 'Nadia K.', city: 'Tanger', rating: 5, comment: 'Très bon séjour, literie confortable et petit-déjeuner varié.' },
    ],
    beach: [
      { username: 'Hajar M.', city: 'Essaouira', rating: 5, comment: 'Belle plage pour marcher au coucher du soleil, ambiance très agréable.' },
      { username: 'Amine S.', city: 'Agadir', rating: 4, comment: 'Espace propre, facile d’accès et parfait pour une sortie entre amis.' },
    ],
    park: [
      { username: 'Lina Z.', city: 'Rabat', rating: 4, comment: 'Parc calme, beaucoup d’ombre et bon endroit pour les enfants.' },
      { username: 'Karim D.', city: 'Meknès', rating: 5, comment: 'Très agréable pour une balade courte et des photos.' },
    ],
    parking: [
      { username: 'Reda N.', city: 'Casablanca', rating: 4, comment: 'Parking facile à trouver, proche des commerces et assez sécurisé.' },
      { username: 'Meryem J.', city: 'Rabat', rating: 4, comment: 'Bonne option quand le centre-ville est chargé.' },
    ],
    mall: [
      { username: 'Salma E.', city: 'Casablanca', rating: 5, comment: 'Beaucoup de boutiques, cafés propres et bon espace pour les familles.' },
      { username: 'Anas P.', city: 'Tanger', rating: 4, comment: 'Mall pratique pour shopping, restauration et cinéma.' },
    ],
    attraction: [
      { username: 'Rania O.', city: 'Marrakech', rating: 5, comment: 'Lieu magnifique pour découvrir l’histoire de la ville.' },
      { username: 'Bilal C.', city: 'Fès', rating: 4, comment: 'Visite intéressante, mieux d’y aller tôt pour éviter la foule.' },
    ],
    fastfood: [
      { username: 'Ilyas Q.', city: 'Agadir', rating: 4, comment: 'Commande rapide, prix raisonnable et bon choix pour manger vite.' },
      { username: 'Aya F.', city: 'Rabat', rating: 4, comment: 'Service correct et menu pratique pour une pause entre amis.' },
    ],
  },
  en: {
    cafe: [
      { username: 'Imane B.', city: 'Rabat', rating: 5, comment: 'Quiet cafe for work, stable wifi, and very kind service.' },
      { username: 'Youssef A.', city: 'Casablanca', rating: 4, comment: 'Good coffee, pleasant terrace, and fair prices for a quick break.' },
    ],
    restaurant: [
      { username: 'Sara L.', city: 'Marrakech', rating: 5, comment: 'Great family restaurant with well-presented Moroccan dishes.' },
      { username: 'Mehdi R.', city: 'Fez', rating: 4, comment: 'Fast service, generous portions, and a warm evening atmosphere.' },
    ],
    hotel: [
      { username: 'Omar T.', city: 'Agadir', rating: 4, comment: 'Clean room, professional welcome, and a practical location.' },
      { username: 'Nadia K.', city: 'Tangier', rating: 5, comment: 'Very good stay, comfortable bed, and varied breakfast.' },
    ],
    beach: [
      { username: 'Hajar M.', city: 'Essaouira', rating: 5, comment: 'Beautiful beach for a sunset walk with a lovely atmosphere.' },
      { username: 'Amine S.', city: 'Agadir', rating: 4, comment: 'Clean area, easy access, and perfect for going out with friends.' },
    ],
    park: [
      { username: 'Lina Z.', city: 'Rabat', rating: 4, comment: 'Quiet park, plenty of shade, and a good place for children.' },
      { username: 'Karim D.', city: 'Meknes', rating: 5, comment: 'Very pleasant for a short walk and photos.' },
    ],
    parking: [
      { username: 'Reda N.', city: 'Casablanca', rating: 4, comment: 'Easy to find, close to shops, and fairly secure.' },
      { username: 'Meryem J.', city: 'Rabat', rating: 4, comment: 'A good option when the city center is busy.' },
    ],
    mall: [
      { username: 'Salma E.', city: 'Casablanca', rating: 5, comment: 'Many shops, clean cafes, and a good space for families.' },
      { username: 'Anas P.', city: 'Tangier', rating: 4, comment: 'Practical mall for shopping, food, and cinema.' },
    ],
    attraction: [
      { username: 'Rania O.', city: 'Marrakech', rating: 5, comment: 'Beautiful place to discover the history of the city.' },
      { username: 'Bilal C.', city: 'Fez', rating: 4, comment: 'Interesting visit, better to go early to avoid crowds.' },
    ],
    fastfood: [
      { username: 'Ilyas Q.', city: 'Agadir', rating: 4, comment: 'Quick order, reasonable price, and a good choice for fast food.' },
      { username: 'Aya F.', city: 'Rabat', rating: 4, comment: 'Decent service and a practical menu for a break with friends.' },
    ],
  },
  ar: {
    cafe: [
      { username: 'إيمان ب.', city: 'الرباط', rating: 5, comment: 'مقهى هادئ للعمل، الإنترنت مستقر والخدمة لطيفة جدًا.' },
      { username: 'يوسف أ.', city: 'الدار البيضاء', rating: 4, comment: 'قهوة جيدة، شرفة مريحة وأسعار مناسبة لاستراحة سريعة.' },
    ],
    restaurant: [
      { username: 'سارة ل.', city: 'مراكش', rating: 5, comment: 'مطعم مناسب للعائلة وأطباق مغربية مقدمة بطريقة جميلة.' },
      { username: 'مهدي ر.', city: 'فاس', rating: 4, comment: 'خدمة سريعة، كميات جيدة وأجواء دافئة في المساء.' },
    ],
    hotel: [
      { username: 'عمر ت.', city: 'أكادير', rating: 4, comment: 'غرفة نظيفة، استقبال محترف وموقع عملي.' },
      { username: 'نادية ك.', city: 'طنجة', rating: 5, comment: 'إقامة ممتازة، سرير مريح وفطور متنوع.' },
    ],
    beach: [
      { username: 'هاجر م.', city: 'الصويرة', rating: 5, comment: 'شاطئ جميل للمشي وقت الغروب وأجواؤه مريحة جدًا.' },
      { username: 'أمين س.', city: 'أكادير', rating: 4, comment: 'مكان نظيف، الوصول إليه سهل ومناسب للخروج مع الأصدقاء.' },
    ],
    park: [
      { username: 'لينا ز.', city: 'الرباط', rating: 4, comment: 'حديقة هادئة، فيها ظل كثير ومناسبة للأطفال.' },
      { username: 'كريم د.', city: 'مكناس', rating: 5, comment: 'ممتازة لجولة قصيرة والتقاط الصور.' },
    ],
    parking: [
      { username: 'رضا ن.', city: 'الدار البيضاء', rating: 4, comment: 'موقف سهل الوصول، قريب من المتاجر وآمن بشكل جيد.' },
      { username: 'مريم ج.', city: 'الرباط', rating: 4, comment: 'اختيار مناسب عندما يكون وسط المدينة مزدحمًا.' },
    ],
    mall: [
      { username: 'سلمى ع.', city: 'الدار البيضاء', rating: 5, comment: 'متاجر كثيرة، مقاهٍ نظيفة ومساحة مناسبة للعائلات.' },
      { username: 'أنس ب.', city: 'طنجة', rating: 4, comment: 'مركز عملي للتسوق والأكل والسينما.' },
    ],
    attraction: [
      { username: 'رانيا و.', city: 'مراكش', rating: 5, comment: 'مكان جميل لاكتشاف تاريخ المدينة.' },
      { username: 'بلال س.', city: 'فاس', rating: 4, comment: 'زيارة ممتعة، الأفضل الذهاب مبكرًا لتجنب الازدحام.' },
    ],
    fastfood: [
      { username: 'إلياس ق.', city: 'أكادير', rating: 4, comment: 'طلب سريع، سعر مناسب واختيار جيد للأكل السريع.' },
      { username: 'آية ف.', city: 'الرباط', rating: 4, comment: 'خدمة مقبولة وقائمة عملية لاستراحة مع الأصدقاء.' },
    ],
  },
};

export const REVIEW_PLACE_NAMES = {
  fr: {
    cafe: ['Café Clock', 'Café de France Agadir'],
    restaurant: ['Al Fassia', 'Pure Passion'],
    hotel: ['La Mamounia', 'Royal Mansour Marrakech'],
    beach: ['Plage d’Agadir', 'Plage d’Essaouira'],
    park: ['Jardin Majorelle', 'Parc Hassan II'],
    parking: ['Parking Marina', 'Parking Centre Ville'],
    mall: ['Morocco Mall', 'Tanger City Mall'],
    attraction: ['Kasbah des Oudayas', 'Médina de Fès'],
    fastfood: ['Tacos de Rabat', 'Burger Marina'],
  },
  en: {
    cafe: ['Cafe Clock', 'Cafe de France Agadir'],
    restaurant: ['Al Fassia', 'Pure Passion'],
    hotel: ['La Mamounia', 'Royal Mansour Marrakech'],
    beach: ['Agadir Beach', 'Essaouira Beach'],
    park: ['Majorelle Garden', 'Hassan II Park'],
    parking: ['Marina Parking', 'City Center Parking'],
    mall: ['Morocco Mall', 'Tangier City Mall'],
    attraction: ['Kasbah of the Oudayas', 'Fez Medina'],
    fastfood: ['Rabat Tacos', 'Marina Burger'],
  },
  ar: {
    cafe: ['Café Clock', 'مقهى فرنسا أكادير'],
    restaurant: ['Al Fassia', 'Pure Passion'],
    hotel: ['La Mamounia', 'Royal Mansour Marrakech'],
    beach: ['شاطئ أكادير', 'شاطئ الصويرة'],
    park: ['حديقة ماجوريل', 'حديقة الحسن الثاني'],
    parking: ['موقف المارينا', 'موقف وسط المدينة'],
    mall: ['Morocco Mall', 'Tanger City Mall'],
    attraction: ['قصبة الأوداية', 'مدينة فاس القديمة'],
    fastfood: ['Tacos de Rabat', 'Burger Marina'],
  },
};

const REVIEW_PHOTOS = {
  cafe: ['/professional-images/cafe.jpg', '/professional-images/cafe-1.jpg'],
  restaurant: ['/professional-images/restaurant.jpg', '/professional-images/restaurant-2.jpg'],
  hotel: ['/professional-images/hotel.jpg', '/professional-images/hotel-2.jpg'],
  beach: ['/professional-images/beach.jpg', '/professional-images/beach-2.jpg'],
  park: ['/professional-images/park.jpg', '/professional-images/park-2.jpg'],
  parking: ['/professional-images/parking.jpg', '/professional-images/parking-2.jpg'],
  mall: ['/professional-images/mall.jpg', '/professional-images/mall-2.jpg'],
  attraction: ['/professional-images/attraction.jpg', '/professional-images/attraction-2.jpg'],
  fastfood: ['/professional-images/fastfood.jpg', '/professional-images/fastfood-2.jpg'],
};

export const PROFILE_SECTIONS = {
  fr: {
    posts: [
      { title: 'Matinée à Marrakech', meta: 'Marrakech · 1.2k vues', text: 'Rooftop calme, thé à la menthe et ruelles de la médina.' },
      { title: 'Pause café à Rabat', meta: 'Rabat · 840 vues', text: 'Adresse pratique pour travailler deux heures avec wifi stable.' },
    ],
    reels: [
      { title: '30 secondes à Essaouira', meta: 'Reel · 18k vues', text: 'Coucher du soleil, remparts et balade près du port.' },
      { title: 'Street food à Fès', meta: 'Reel · 9.4k vues', text: 'Petites adresses locales testées pendant une soirée.' },
    ],
    saved: [
      { title: 'Café Clock', meta: 'Marrakech · Café', text: 'Enregistré pour le rooftop et les soirées culturelles.' },
      { title: 'La Mamounia', meta: 'Marrakech · Hôtel', text: 'Enregistré pour un futur séjour luxe.' },
    ],
    cities: [
      { title: 'Casablanca', meta: '12 lieux visités', text: 'Cafés, malls et restaurants proches du centre.' },
      { title: 'Agadir', meta: '9 lieux visités', text: 'Plage, marina et adresses familiales.' },
    ],
    memories: [
      { title: 'Souvenir du port', meta: 'Essaouira · Avril 2026', text: 'Balade courte, photos et dîner de poisson frais.' },
      { title: 'Weekend à Rabat', meta: 'Rabat · Mars 2026', text: 'Jardin calme, café avec terrasse et visite culturelle.' },
    ],
  },
  en: {
    posts: [
      { title: 'Morning in Marrakech', meta: 'Marrakech · 1.2k views', text: 'Quiet rooftop, mint tea, and medina streets.' },
      { title: 'Coffee break in Rabat', meta: 'Rabat · 840 views', text: 'Practical place for two hours of work with stable wifi.' },
    ],
    reels: [
      { title: '30 seconds in Essaouira', meta: 'Reel · 18k views', text: 'Sunset, city walls, and a walk near the port.' },
      { title: 'Street food in Fez', meta: 'Reel · 9.4k views', text: 'Small local spots tested during an evening walk.' },
    ],
    saved: [
      { title: 'Cafe Clock', meta: 'Marrakech · Cafe', text: 'Saved for the rooftop and cultural evenings.' },
      { title: 'La Mamounia', meta: 'Marrakech · Hotel', text: 'Saved for a future luxury stay.' },
    ],
    cities: [
      { title: 'Casablanca', meta: '12 visited places', text: 'Cafes, malls, and restaurants near the center.' },
      { title: 'Agadir', meta: '9 visited places', text: 'Beach, marina, and family-friendly places.' },
    ],
    memories: [
      { title: 'Port memory', meta: 'Essaouira · April 2026', text: 'Short walk, photos, and fresh fish dinner.' },
      { title: 'Weekend in Rabat', meta: 'Rabat · March 2026', text: 'Quiet garden, cafe terrace, and cultural visit.' },
    ],
  },
  ar: {
    posts: [
      { title: 'صباح في مراكش', meta: 'مراكش · 1.2k مشاهدة', text: 'سطح هادئ، شاي بالنعناع وأزقة المدينة القديمة.' },
      { title: 'استراحة قهوة في الرباط', meta: 'الرباط · 840 مشاهدة', text: 'مكان عملي للعمل ساعتين مع إنترنت مستقر.' },
    ],
    reels: [
      { title: '30 ثانية في الصويرة', meta: 'ريل · 18k مشاهدة', text: 'غروب الشمس، الأسوار وجولة قرب الميناء.' },
      { title: 'أكل الشارع في فاس', meta: 'ريل · 9.4k مشاهدة', text: 'أماكن محلية صغيرة تم تجربتها في المساء.' },
    ],
    saved: [
      { title: 'Café Clock', meta: 'مراكش · مقهى', text: 'محفوظ من أجل السطح والأنشطة الثقافية.' },
      { title: 'La Mamounia', meta: 'مراكش · فندق', text: 'محفوظ لإقامة فاخرة لاحقًا.' },
    ],
    cities: [
      { title: 'الدار البيضاء', meta: '12 مكانًا تمت زيارته', text: 'مقاهٍ ومراكز تجارية ومطاعم قرب المركز.' },
      { title: 'أكادير', meta: '9 أماكن تمت زيارتها', text: 'شاطئ ومارينا وأماكن مناسبة للعائلة.' },
    ],
    memories: [
      { title: 'ذكرى الميناء', meta: 'الصويرة · أبريل 2026', text: 'جولة قصيرة، صور وعشاء سمك طازج.' },
      { title: 'نهاية أسبوع في الرباط', meta: 'الرباط · مارس 2026', text: 'حديقة هادئة، مقهى بشرفة وزيارة ثقافية.' },
    ],
  },
};

export function getCategoryLabel(category, language) {
  return CATEGORY_LABELS[language]?.[category] || CATEGORY_LABELS.fr[category] || category;
}

export function getMoodLabel(mood, language) {
  return MOOD_LABELS[language]?.[mood] || MOOD_LABELS.fr[mood] || mood;
}

export function getLocalizedDescription(place, language, fallback) {
  if (!place) return fallback;
  if (language === 'fr' && fallback) return fallback;
  const template = CATEGORY_DESCRIPTIONS[language]?.[place.category];
  return template ? template(place.city) : fallback;
}

export function getReviewsForPlace(place, language) {
  const bank = REVIEW_BANK[language] || REVIEW_BANK.fr;
  const reviews = bank[place?.category] || bank.attraction || [];
  return reviews.map((review, index) => ({
    ...review,
    placeName: place?.name || getSamplePlaceName(place?.category, language, 0),
    photoUrl: REVIEW_PHOTOS[place?.category]?.[index % 2],
  }));
}

export function getSamplePlaceName(category, language, index = 0) {
  const names = REVIEW_PLACE_NAMES[language]?.[category] || REVIEW_PLACE_NAMES.fr[category] || [];
  return names[index % Math.max(names.length, 1)] || category;
}

export function getReviewPhoto(category, index = 0) {
  const photos = REVIEW_PHOTOS[category] || REVIEW_PHOTOS.attraction;
  return photos[index % photos.length];
}
