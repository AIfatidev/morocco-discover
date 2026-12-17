import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { CATEGORY_ICONS, getPlaceId } from '../data/places';
import { CategoryIcon, Icon, categoryIconSvg } from './Icon';
import styles from './Map.module.css';

// Fix Leaflet's broken default icon URLs in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Build a monochrome div-icon for each category
function makeCategoryIcon(category) {
  const icon = CATEGORY_ICONS[category] || 'pin';
  return L.divIcon({
    className: '',
    html: `<div class="custom-marker" title="${category}">${categoryIconSvg(icon)}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -38],
  });
}

// Sub-component that pans/zooms the map when center prop changes
function MapController({ center, zoom }) {
  const map = useMap();
  const prevCenter = useRef(null);

  useEffect(() => {
    if (!center) return;
    const key = `${center.lat},${center.lng}`;
    if (prevCenter.current === key) return;
    prevCenter.current = key;
    map.flyTo([center.lat, center.lng], zoom || 13, { duration: 1.2 });
  }, [center, zoom, map]);

  return null;
}

export default function Map({ places, center, zoom, onMarkerClick }) {
  // Default: centred on Agadir
  const defaultCenter = [30.4278, -9.5981];
  const defaultZoom   = 13;

  return (
    <div className={styles.mapWrapper}>
      <MapContainer
        center={defaultCenter}
        zoom={defaultZoom}
        className={styles.map}
        scrollWheelZoom={true}
      >
        {/* OpenStreetMap tiles — free, no API key required */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Auto-pan when city changes */}
        {center && <MapController center={center} zoom={zoom} />}

        {/* One marker per place */}
        {places.filter(Boolean).map((place, index) => (
          <Marker
            key={`${getPlaceId(place)}|${index}`}
            position={[place.location.lat, place.location.lng]}
            icon={makeCategoryIcon(place.category)}
            eventHandlers={{ click: () => onMarkerClick && onMarkerClick(place) }}
          >
            <Popup>
              <div className={styles.popup}>
                <strong>{place.name}</strong>
                <span><CategoryIcon category={CATEGORY_ICONS[place.category]} className={styles.inlineIcon} /> {place.category}</span>
                <span><Icon name="pin" className={styles.inlineIcon} /> {place.city}</span>
                <span><Icon name="star" className={styles.inlineIcon} /> {(place.rating || 0).toFixed(1)} ({place.reviewCount} reviews)</span>
                <button onClick={() => onMarkerClick && onMarkerClick(place)}>
                  View details →
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
