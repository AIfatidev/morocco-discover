import { useEffect, useMemo, useState } from 'react';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import PlaceCard from './components/PlaceCard';
import PlaceModal from './components/PlaceModal';
import ProfilePage from './components/ProfilePage';
import { Icon } from './components/Icon';
import { COPY } from './i18n';
import { getCategoryLabel, getReviewPhoto, getReviewsForPlace, getSamplePlaceName, PROFILE_SECTIONS, REVIEW_BANK } from './localizedContent';
import { PLACES, dedupePlaces, filterPlaces, getPlaceId, limitPlacesPerCityCategory } from './data/places';
import styles from './App.module.css';

const NEARBY_LIMIT = 36;

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function getDistanceKm(from, to) {
  const earthRadiusKm = 6371;
  const dLat = toRadians(to.lat - from.lat);
  const dLng = toRadians(to.lng - from.lng);
  const lat1 = toRadians(from.lat);
  const lat2 = toRadians(to.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function getNearbyPlaces(coords) {
  return dedupePlaces(PLACES)
    .filter(place => place?.location?.lat && place?.location?.lng)
    .map(place => ({
      ...place,
      distanceKm: getDistanceKm(coords, place.location),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, NEARBY_LIMIT);
}

function CommentsSection({ labels, language, onExplore }) {
  const reviewGroups = Object.entries(REVIEW_BANK[language] || REVIEW_BANK.fr);

  return (
    <section id="comments" className={styles.commentsSection}>
      <div className={styles.commentsIntro}>
        <p className={styles.sectionLabel}>{labels.comments}</p>
        <h2>{labels.commentsTitle}</h2>
        <p>{labels.commentsDesc}</p>
        <button className={styles.locateBtn} type="button" onClick={onExplore}>
          <Icon name="grid" className={styles.buttonIcon} />
          {labels.commentsCta}
        </button>
      </div>

      <div className={styles.commentCards}>
        {reviewGroups.map(([category, reviews]) => (
          <article className={styles.commentCard} key={category}>
            <div className={styles.commentGroupTitle}>
              <Icon name="message" className={styles.buttonIcon} />
              <strong>{getCategoryLabel(category, language)}</strong>
            </div>
            {reviews.map((item, index) => (
              <div className={styles.commentItem} key={`${category}-${item.username}-${item.city}`}>
                <div className={styles.commentHeader}>
                  <div className={styles.commentAvatar}>{item.username.charAt(0)}</div>
                  <div>
                    <strong>{item.username}</strong>
                    <span>{getSamplePlaceName(category, language, index)} · {item.city}</span>
                  </div>
                  <span className={styles.commentRating}>
                    <Icon name="star" className={styles.buttonIcon} />
                    {item.rating}
                  </span>
                </div>
                <p>{item.comment}</p>
                <img
                  className={styles.commentPhoto}
                  src={getReviewPhoto(category, index)}
                  alt={getSamplePlaceName(category, language, index)}
                />
              </div>
            ))}
          </article>
        ))}
      </div>
    </section>
  );
}

function AppContent() {
  const { user } = useAuth();

  const [language, setLanguage] = useState('fr');
  const [theme, setTheme] = useState('light');
  const [city, setCity] = useState('');
  const [filters, setFilters] = useState({});
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFavs, setShowFavs] = useState(false);
  const [activeSection, setActiveSection] = useState('discover');
  const [liveLocation, setLiveLocation] = useState('Position pas encore détectée');
  const [userCoords, setUserCoords] = useState(null);
  const [nearbyPlaces, setNearbyPlaces] = useState([]);
  const [locationStatus, setLocationStatus] = useState('idle');
  const [locationError, setLocationError] = useState('');
  const labels = COPY[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const places = useMemo(() => {
    const nextPlaces = showFavs
      ? PLACES.filter(Boolean).filter(p => favorites.includes(getPlaceId(p)))
      : filterPlaces({ city, ...filters });

    const cleanPlaces = dedupePlaces(nextPlaces);
    return filters.category === 'cafe'
      ? limitPlacesPerCityCategory(cleanPlaces, 16)
      : cleanPlaces;
  }, [city, filters, showFavs, favorites]);

  const handleSearch = (newFilters) => {
    setFilters(newFilters);
    if ('city' in newFilters) setCity(newFilters.city);
    setShowFavs(false);
    setActiveSection('discover');
  };

  const handleNearby = () => {
    setActiveSection('localisation');
    setLocationError('');

    if (!navigator.geolocation) {
      setLocationStatus('error');
      setLiveLocation(labels.locationError);
      return;
    }

    setLocationStatus('loading');
    setLiveLocation(labels.locating);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: pos.coords.accuracy,
        };
        const nextNearbyPlaces = getNearbyPlaces(coords);

        setCity('');
        setFilters({});
        setShowFavs(false);
        setUserCoords(coords);
        setNearbyPlaces(nextNearbyPlaces);
        setLocationStatus('ready');
        setLiveLocation(`Lat ${coords.lat.toFixed(4)}, Lng ${coords.lng.toFixed(4)}`);
      },
      () => {
        setLocationStatus('error');
        setLiveLocation('Position indisponible');
        setLocationError(labels.locationError);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  };

  const toggleFav = (place) => {
    const id = getPlaceId(place);
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const handleFavsToggle = () => {
    setShowFavs(v => !v);
  };

  const handleHome = () => {
    setActiveSection('discover');
    setShowFavs(false);
  };

  return (
    <div className={styles.app}>
      <Navbar
        onHome={handleHome}
        onNearby={handleNearby}
        onSectionSelect={setActiveSection}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onThemeToggle={() => setTheme(current => current === 'dark' ? 'light' : 'dark')}
        labels={labels}
        activeSection={activeSection}
      />

      <main className={styles.main}>
        <div className={styles.hero}>
          <div className={styles.heroContent}>
            <p className={styles.heroSub}>{labels.heroSub}</p>
            <h1>{labels.heroTitleA}<br /><em>{labels.heroTitleB}</em></h1>
            <p className={styles.heroDesc}>{labels.heroDesc}</p>
          </div>
          <div className={styles.heroPattern} aria-hidden="true" />
        </div>

        <div className={styles.container}>
          {activeSection === 'discover' && (
            <>
              <SearchBar labels={labels.search} language={language} onSearch={handleSearch} city={city} />

              <div className={styles.resultsHeader}>
                <span className={styles.resultCount}>
                  {`${places.length} ${places.length === 1 ? labels.placeFound : labels.placesFound}`}
                  {city ? ` ${labels.inCity} ${city}` : ` ${labels.across}`}
                </span>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <button className={`${styles.viewBtn} ${styles.active}`}>
                    <Icon name="grid" className={styles.buttonIcon} />
                  </button>
                  <button
                    className={`${styles.favToggle} ${showFavs ? styles.favActive : ''}`}
                    onClick={handleFavsToggle}
                  >
                    <Icon name="heart" filled={showFavs} className={styles.buttonIcon} />
                    {labels.myFavorites}
                    {favorites.length > 0 && (
                      <span className={styles.favCount}>{favorites.length}</span>
                    )}
                  </button>
                </div>
              </div>

              {places.length === 0 ? (
                <div className={styles.empty}>
                  <Icon name="map" className={styles.emptyIcon} />
                  <p>{labels.noPlaces}</p>
                </div>
              ) : (
                <div className={styles.grid}>
                  {places.map((place, index) => (
                    <PlaceCard
                      key={`${getPlaceId(place)}|${index}`}
                      place={place}
                      onClick={setSelectedPlace}
                      isFavorite={favorites.includes(getPlaceId(place))}
                      onFavoriteToggle={toggleFav}
                      language={language}
                    />
                  ))}
                </div>
              )}
            </>
          )}

          {activeSection === 'profile' && (
            <ProfilePage
              user={user}
              onHome={handleHome}
              homeLabel={labels.home}
              labels={labels.profileDemo}
              sections={PROFILE_SECTIONS[language] || PROFILE_SECTIONS.fr}
            />
          )}

          {activeSection === 'comments' && (
            <CommentsSection labels={labels} language={language} onExplore={handleHome} />
          )}

          {activeSection === 'localisation' && (
            <section id="localisation" className={styles.locationSection}>
              <div className={styles.locationIntro}>
                <p className={styles.sectionLabel}>{labels.location}</p>
                <h2>{labels.locationTitle}</h2>
                <p>{labels.locationDesc}</p>
                <button
                  className={styles.locateBtn}
                  onClick={handleNearby}
                  disabled={locationStatus === 'loading'}
                >
                  <Icon name="pin" className={styles.buttonIcon} />
                  {locationStatus === 'loading' ? labels.locating : userCoords ? labels.refreshLocation : labels.detectLocation}
                </button>
              </div>
              <div className={styles.liveCard}>
                <Icon name="pin" className={styles.liveIcon} />
                <strong>{labels.currentLocation}</strong>
                <span>{liveLocation}</span>
                {userCoords && (
                  <span>{labels.precision} {Math.round(userCoords.accuracy || 0)} m</span>
                )}
                {locationError && <span className={styles.locationError}>{locationError}</span>}
              </div>

              {locationStatus === 'loading' && (
                <div className={styles.locationMessage}>
                  <Icon name="map" className={styles.emptyIcon} />
                  <p>{labels.locationPrompt}</p>
                </div>
              )}

              {locationStatus === 'ready' && nearbyPlaces.length > 0 && (
                <div className={styles.nearbyResults}>
                  <div className={styles.resultsHeader}>
                    <span className={styles.resultCount}>
                      {nearbyPlaces.length} {labels.nearbyCount}
                    </span>
                  </div>
                  <div className={styles.grid}>
                    {nearbyPlaces.map((place, index) => (
                      <PlaceCard
                        key={`${getPlaceId(place)}|nearby|${index}`}
                        place={place}
                        onClick={setSelectedPlace}
                        isFavorite={favorites.includes(getPlaceId(place))}
                        onFavoriteToggle={toggleFav}
                        language={language}
                      />
                    ))}
                  </div>
                </div>
              )}

              {locationStatus === 'error' && (
                <div className={styles.locationMessage}>
                  <Icon name="map" className={styles.emptyIcon} />
                  <p>{locationError || labels.locationError}</p>
                </div>
              )}
            </section>
          )}

          {activeSection === 'contact' && (
            <section id="contact" className={styles.infoSection}>
              <div>
                <p className={styles.sectionLabel}>{labels.contact}</p>
                <h2>{labels.contactTitle}</h2>
                <p>{labels.contactDesc}</p>
              </div>
              <div className={styles.contactGrid}>
                <a href="mailto:hello@discovermorocco.test">
                  <Icon name="message" className={styles.contactIcon} />
                  hello@discovermorocco.test
                </a>
                <a href="#profile" onClick={() => setActiveSection('profile')}>
                  <Icon name="user" className={styles.contactIcon} />
                  {labels.openProfile}
                </a>
              </div>
            </section>
          )}
        </div>
      </main>

      <footer className={styles.footer}>
        <p><Icon name="flag" className={styles.footerIcon} /> {labels.footer}</p>
      </footer>

      {selectedPlace && (
        <PlaceModal
          place={selectedPlace}
          onClose={() => setSelectedPlace(null)}
          labels={labels.modal}
          sampleReviews={getReviewsForPlace(selectedPlace, language)}
          language={language}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
