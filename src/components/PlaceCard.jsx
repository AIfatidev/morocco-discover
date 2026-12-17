import { CATEGORY_ICONS, PRICE_LABELS } from '../data/places';
import { getCategoryFallbackImage, getPlaceImage } from '../data/placeImages';
import { getCategoryLabel, getLocalizedDescription, getMoodLabel } from '../localizedContent';
import { cleanText } from '../utils/text';
import { CategoryIcon, Icon } from './Icon';
import styles from './PlaceCard.module.css';

function Stars({ rating }) {
  return (
    <span className={styles.stars}>
      <Icon name="star" className={styles.inlineIcon} />
      <span> {(rating || 0).toFixed(1)}</span>
    </span>
  );
}

function formatDistance(distanceKm) {
  if (!Number.isFinite(distanceKm)) return '';
  if (distanceKm < 1) return `${Math.round(distanceKm * 1000)} m`;
  return `${distanceKm.toFixed(distanceKm < 10 ? 1 : 0)} km`;
}

export default function PlaceCard({ place, onClick, isFavorite, onFavoriteToggle, language = 'fr' }) {
  const fav = isFavorite;
  const distanceLabel = formatDistance(place.distanceKm);

  const handleFav = (e) => {
    e.stopPropagation();
    onFavoriteToggle && onFavoriteToggle(place);
  };

  const imageSrc = getPlaceImage(place);
  const fallbackImage = getCategoryFallbackImage(place.category);

  const handleImageError = (e) => {
    if (e.currentTarget.src.endsWith(fallbackImage)) return;
    e.currentTarget.src = fallbackImage;
  };

  return (
    <div className={styles.card} onClick={() => onClick(place)}>
      <div className={styles.imageWrap}>
        <img src={imageSrc} alt={cleanText(place.name) || place.category} onError={handleImageError} />
        <span className={styles.category}>
          <CategoryIcon category={CATEGORY_ICONS[place.category]} className={styles.inlineIcon} />
          {getCategoryLabel(place.category, language)}
        </span>
        <button
          className={`${styles.favBtn} ${fav ? styles.faved : ''}`}
          onClick={handleFav}
        >
          <Icon name="heart" filled={fav} />
        </button>
      </div>

      <div className={styles.body}>
        <div className={styles.cityRow}>
          <span className={styles.city}><Icon name="pin" className={styles.inlineIcon} /> {place.city}</span>
          <span className={styles.price}>{PRICE_LABELS[place.priceRange]}</span>
        </div>
        <h3 className={styles.name}>{cleanText(place.name)}</h3>
        <p className={styles.desc}>
          {getLocalizedDescription(place, language, cleanText(place.description))}
        </p>
        <div className={styles.footer}>
          <Stars rating={place.rating || 0} />
          <span className={styles.reviews}>({place.reviewCount || 0})</span>
          {distanceLabel && (
            <span className={styles.distance}>
              <Icon name="pin" className={styles.inlineIcon} />
              {distanceLabel}
            </span>
          )}
          {place.openingHours && <span className={styles.hours}><Icon name="clock" className={styles.inlineIcon} /> {place.openingHours}</span>}
        </div>
        {place.mood && place.mood.length > 0 && (
          <div className={styles.moodTags}>
            {place.mood.map(m => <span key={m} className={styles.moodTag}>{getMoodLabel(m, language)}</span>)}
          </div>
        )}
      </div>
    </div>
  );
}
