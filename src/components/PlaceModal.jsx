import { useEffect, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import { useAuth } from '../hooks/useAuth';
import { CATEGORY_ICONS, PRICE_LABELS } from '../data/places';
import { getCategoryFallbackImage, getPlaceImage } from '../data/placeImages';
import { getCategoryLabel, getLocalizedDescription } from '../localizedContent';
import { cleanText } from '../utils/text';
import { CategoryIcon, Icon } from './Icon';
import styles from './PlaceModal.module.css';

const PHOTO_COPY = {
  fr: { add: 'Ajouter une photo du lieu', remove: 'Retirer la photo', preview: 'Aperçu de la photo', guest: 'Voyageur invité' },
  en: { add: 'Add a place photo', remove: 'Remove photo', preview: 'Photo preview', guest: 'Guest traveler' },
  ar: { add: 'إضافة صورة للمكان', remove: 'حذف الصورة', preview: 'معاينة الصورة', guest: 'مسافر ضيف' },
};

const SMART_COPY = {
  fr: {
    ar: 'AR Camera',
    openAr: 'Voir en AR',
    closeAr: 'Fermer AR',
    arHint: 'Pointez la caméra vers la rue et gardez ce panneau comme guide virtuel.',
    cameraError: 'Impossible d’ouvrir la caméra. Vérifiez les permissions du navigateur.',
    transport: 'Smart Transport',
    transportHint: 'Options rapides pour arriver à cette adresse.',
    walking: 'À pied',
    taxi: 'Taxi',
    transit: 'Transport public',
    drive: 'Voiture',
    openDirections: 'Itinéraire',
    min: 'min',
  },
  en: {
    ar: 'AR Camera',
    openAr: 'View in AR',
    closeAr: 'Close AR',
    arHint: 'Point the camera toward the street and use this panel as a virtual guide.',
    cameraError: 'Unable to open the camera. Check browser permissions.',
    transport: 'Smart Transport',
    transportHint: 'Fast ways to reach this place.',
    walking: 'Walking',
    taxi: 'Taxi',
    transit: 'Public transport',
    drive: 'Car',
    openDirections: 'Directions',
    min: 'min',
  },
  ar: {
    ar: 'كاميرا AR',
    openAr: 'عرض بالواقع المعزز',
    closeAr: 'إغلاق AR',
    arHint: 'وجّه الكاميرا نحو الشارع واستعمل هذه البطاقة كدليل افتراضي.',
    cameraError: 'تعذر فتح الكاميرا. تحقق من صلاحيات المتصفح.',
    transport: 'النقل الذكي',
    transportHint: 'اقتراحات سريعة للوصول إلى هذا المكان.',
    walking: 'مشياً',
    taxi: 'طاكسي',
    transit: 'نقل عمومي',
    drive: 'سيارة',
    openDirections: 'المسار',
    min: 'د',
  },
};

// Fix Leaflet icon in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function PlaceModal({ place, onClose, labels, sampleReviews = [], language = 'fr' }) {
  const { user } = useAuth();
  const videoRef = useRef(null);
  const [rating, setRating]       = useState(5);
  const [comment, setComment]     = useState('');
  const [photoUrl, setPhotoUrl]   = useState('');
  const [reviews, setReviews]     = useState(place.reviews?.length ? place.reviews : sampleReviews);
  const [showAr, setShowAr]       = useState(false);
  const [cameraError, setCameraError] = useState('');
  const photoCopy = PHOTO_COPY[language] || PHOTO_COPY.fr;
  const smartCopy = SMART_COPY[language] || SMART_COPY.fr;

  useEffect(() => {
    if (!showAr) return undefined;
    let stream;
    let cancelled = false;

    async function openCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }
        if (videoRef.current) videoRef.current.srcObject = stream;
      } catch {
        setCameraError(smartCopy.cameraError);
      }
    }

    openCamera();

    return () => {
      cancelled = true;
      if (stream) stream.getTracks().forEach(track => track.stop());
      if (videoRef.current) videoRef.current.srcObject = null;
    };
  }, [showAr, smartCopy.cameraError]);

  const submitReview = () => {
    if (!comment.trim()) return;
    setReviews(prev => [{
      username: user?.username || photoCopy.guest,
      rating,
      comment,
      photoUrl,
      placeName: place.name,
      city: place.city,
      createdAt: new Date(),
    }, ...prev]);
    setComment('');
    setPhotoUrl('');
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setPhotoUrl(String(reader.result || ''));
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const icon = CATEGORY_ICONS[place.category] || 'pin';
  const imageSrc = getPlaceImage(place);
  const fallbackImage = getCategoryFallbackImage(place.category);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.location.lat},${place.location.lng}`;
  const transportOptions = [
    { icon: 'route', label: smartCopy.walking, value: '12-20', detail: '0.9-1.6 km' },
    { icon: 'pin', label: smartCopy.taxi, value: '5-10', detail: place.city },
    { icon: 'map', label: smartCopy.transit, value: '10-18', detail: place.city },
    { icon: 'compass', label: smartCopy.drive, value: '6-12', detail: place.city },
  ];

  const handleImageError = (e) => {
    if (e.currentTarget.src.endsWith(fallbackImage)) return;
    e.currentTarget.src = fallbackImage;
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>x</button>

        {/* Hero image */}
        <div className={styles.hero}>
          <img src={imageSrc} alt={cleanText(place.name)} onError={handleImageError} />
        </div>

        <div className={styles.content}>
          <div className={styles.header}>
            <span className={styles.city}><Icon name="pin" className={styles.inlineIcon} /> {place.city}</span>
            <h2>{cleanText(place.name)}</h2>
            <div className={styles.meta}>
              <span className={styles.stars}>
                <Icon name="star" className={styles.inlineIcon} /> {(place.rating || 0).toFixed(1)}
              </span>
              <span className={styles.cat}><CategoryIcon category={icon} className={styles.inlineIcon} /> {getCategoryLabel(place.category, language)}</span>
              <span className={styles.price}>{PRICE_LABELS[place.priceRange]}</span>
            </div>
          </div>

          <p className={styles.desc}>
            {getLocalizedDescription(place, language, cleanText(place.description))}
          </p>

          {place.openingHours && (
            <p className={styles.info}><Icon name="clock" className={styles.inlineIcon} /> {place.openingHours}</p>
          )}

          {place.tags && place.tags.length > 0 && (
            <div className={styles.tags}>
              {place.tags.map(t => <span key={t} className={styles.tag}>#{cleanText(t)}</span>)}
            </div>
          )}

          {/* Mini Leaflet map */}
          <div className={styles.mapBox}>
            <MapContainer
              center={[place.location.lat, place.location.lng]}
              zoom={15}
              style={{ width: '100%', height: '200px', borderRadius: '10px' }}
              scrollWheelZoom={false}
              zoomControl={false}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[place.location.lat, place.location.lng]} />
            </MapContainer>
          </div>

          <a
            className={styles.mapLink}
            href={`https://www.google.com/maps?q=${place.location.lat},${place.location.lng}`}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="map" className={styles.inlineIcon} />
            {labels.openMaps}
          </a>

          <div className={styles.smartGrid}>
            <section className={styles.smartPanel}>
              <div className={styles.smartPanelHeader}>
                <Icon name="camera" className={styles.smartIcon} />
                <div>
                  <h3>{smartCopy.ar}</h3>
                  <p>{smartCopy.arHint}</p>
                </div>
              </div>
              <button className={styles.smartButton} type="button" onClick={() => { setCameraError(''); setShowAr(v => !v); }}>
                {showAr ? smartCopy.closeAr : smartCopy.openAr}
              </button>
              {cameraError && <p className={styles.cameraError}>{cameraError}</p>}
              {showAr && (
                <div className={styles.arViewer}>
                  <video ref={videoRef} autoPlay muted playsInline />
                  <div className={styles.arOverlay}>
                    <span>{cleanText(place.name)}</span>
                    <strong>{Math.round((place.rating || 4.2) * 10) / 10} ★</strong>
                    <small>{place.city}</small>
                  </div>
                </div>
              )}
            </section>

            <section className={styles.smartPanel}>
              <div className={styles.smartPanelHeader}>
                <Icon name="route" className={styles.smartIcon} />
                <div>
                  <h3>{smartCopy.transport}</h3>
                  <p>{smartCopy.transportHint}</p>
                </div>
              </div>
              <div className={styles.transportList}>
                {transportOptions.map(option => (
                  <a
                    key={option.label}
                    className={styles.transportItem}
                    href={directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon name={option.icon} className={styles.inlineIcon} />
                    <span>
                      <strong>{option.label}</strong>
                      <small>{option.detail}</small>
                    </span>
                    <em>{option.value} {smartCopy.min}</em>
                  </a>
                ))}
              </div>
              <a className={styles.directionsLink} href={directionsUrl} target="_blank" rel="noreferrer">
                {smartCopy.openDirections}
              </a>
            </section>
          </div>

          {/* Reviews */}
          <div className={styles.section}>
            <h3>{labels.reviews} ({reviews.length})</h3>
            {reviews.length === 0 && <p className={styles.noReviews}>{labels.noReviews}</p>}
            {reviews.slice(0, 5).map((r, i) => (
              <div key={i} className={styles.review}>
                <div className={styles.reviewHeader}>
                  <strong>{r.username}</strong>
                  {(r.placeName || r.city) && (
                    <small>{r.placeName ? `${cleanText(r.placeName)} - ${r.city}` : r.city}</small>
                  )}
                  <span className={styles.stars}><Icon name="star" className={styles.inlineIcon} /> {r.rating}</span>
                </div>
                <p>{r.comment}</p>
                {r.photoUrl && (
                  <img className={styles.reviewPhoto} src={r.photoUrl} alt={cleanText(r.placeName) || r.city || 'review'} />
                )}
              </div>
            ))}
          </div>

          {/* Add review */}
          <div className={styles.section}>
            <h3>{labels.addReview}</h3>
            <div className={styles.ratingInput}>
              {[1,2,3,4,5].map(n => (
                <button
                  key={n}
                  className={`${styles.star} ${n <= rating ? styles.activeStar : ''}`}
                  onClick={() => setRating(n)}
                ><Icon name="star" className={styles.starIcon} filled={n <= rating} /></button>
              ))}
            </div>
            <textarea
              className={styles.textarea}
              placeholder={labels.placeholder}
              value={comment}
              onChange={e => setComment(e.target.value)}
              rows={3}
            />
            <div className={styles.photoUploadRow}>
              <label className={styles.photoUpload}>
                <Icon name="camera" className={styles.inlineIcon} />
                {photoCopy.add}
                <input type="file" accept="image/*" onChange={handlePhotoChange} />
              </label>
              {photoUrl && (
                <button className={styles.removePhoto} type="button" onClick={() => setPhotoUrl('')}>
                  {photoCopy.remove}
                </button>
              )}
            </div>
            {photoUrl && (
              <div className={styles.photoPreview}>
                <img src={photoUrl} alt={photoCopy.preview} />
              </div>
            )}
            <button className="btn-primary" onClick={submitReview}>
              {labels.post}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
