import { useRef, useState } from 'react';
import { CATEGORIES, CATEGORY_ICONS, CITIES, MOODS } from '../data/places';
import { CategoryIcon, Icon } from './Icon';
import styles from './SearchBar.module.css';

const VOICE_COPY = {
  fr: {
    start: 'Recherche vocale',
    listening: 'Écoute...',
    unsupported: 'Recherche vocale non supportée par ce navigateur.',
  },
  en: {
    start: 'Voice search',
    listening: 'Listening...',
    unsupported: 'Voice search is not supported by this browser.',
  },
  ar: {
    start: 'البحث بالصوت',
    listening: 'جاري الاستماع...',
    unsupported: 'البحث بالصوت غير مدعوم في هذا المتصفح.',
  },
};

function getPriceOptions(labels) {
  return [
    { value: '', label: labels.anyPrice },
    { value: 'free', label: labels.free },
    { value: 'budget', label: labels.budget },
    { value: 'moderate', label: labels.moderate },
    { value: 'expensive', label: labels.expensive },
  ];
}

function getCityOptions(labels) {
  return [
    { value: '', label: labels.allCity },
    ...CITIES.map(city => ({ value: city, label: city })),
  ];
}

function getCategoryLabel(labels, value, fallback) {
  return labels.categories[value || 'all'] || fallback;
}

function getMoodOptions(labels) {
  return MOODS.map(option => ({
    ...option,
    label: option.value ? labels.moods[option.value] || option.label : labels.anyMood,
  }));
}

function FilterMenu({ label, icon, value, options, onChange }) {
  const selected = options.find(option => option.value === value) || options[0];
  return (
    <div className={styles.filterMenu}>
      <button className={styles.filterTrigger} type="button">
        <Icon name={icon} className={styles.filterIcon} />
        <span>{selected.label || label}</span>
        <span className={styles.filterChevron}>v</span>
      </button>
      <div className={styles.filterDropdown}>
        {options.map(option => (
          <button
            key={option.value || 'all'}
            type="button"
            className={`${styles.filterOption} ${value === option.value ? styles.filterActive : ''}`}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SearchBar({ labels, language = 'fr', onSearch, city = '' }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [mood, setMood] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [citySuggestions, setCitySuggestions] = useState([]);
  const [voiceStatus, setVoiceStatus] = useState('');
  const inputRef = useRef(null);
  const priceOptions = getPriceOptions(labels);
  const cityOptions = getCityOptions(labels);
  const moodOptions = getMoodOptions(labels);
  const voiceCopy = VOICE_COPY[language] || VOICE_COPY.fr;

  const emit = (overrides = {}) => {
    onSearch({ search: search.trim(), category, mood, priceRange, ...overrides });
  };

  const handleSearchChange = (val) => {
    setSearch(val);
    if (val.trim().length >= 1) {
      const q = val.trim().toLowerCase();
      const matches = CITIES.filter(c => c.toLowerCase().includes(q));
      setCitySuggestions(matches.slice(0, 6));
    } else {
      setCitySuggestions([]);
    }
  };

  const handleCityPick = (pickedCity) => {
    setSearch('');
    setCitySuggestions([]);
    emit({ city: pickedCity });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      setCitySuggestions([]);
      emit();
    }
    if (e.key === 'Escape') setCitySuggestions([]);
  };

  const startVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setVoiceStatus(voiceCopy.unsupported);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language === 'ar' ? 'ar-MA' : language === 'en' ? 'en-US' : 'fr-FR';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setVoiceStatus(voiceCopy.listening);
    recognition.onresult = (event) => {
      const spokenText = event.results?.[0]?.[0]?.transcript || '';
      setSearch(spokenText);
      setCitySuggestions([]);
      onSearch({ search: spokenText.trim(), category, mood, priceRange });
    };
    recognition.onerror = () => setVoiceStatus('');
    recognition.onend = () => setVoiceStatus('');
    recognition.start();
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.mainRow}>
        <div className={styles.searchInputWrap}>
          <div className={styles.searchInput}>
            <Icon name="search" className={styles.inputIcon} />
            <input
              ref={inputRef}
              type="text"
              placeholder={labels.placeholder}
              value={search}
              onChange={e => handleSearchChange(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
            />
          </div>
          {citySuggestions.length > 0 && (
            <div className={styles.citySuggestionsDropdown}>
              <p className={styles.suggestLabel}>
                <Icon name="pin" className={styles.suggestLabelIcon} /> {labels.cities}
              </p>
              {citySuggestions.map(c => (
                <button
                  key={c}
                  type="button"
                  className={styles.citySuggestionItem}
                  onMouseDown={() => handleCityPick(c)}
                >
                  <Icon name="pin" className={styles.suggestItemIcon} />
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
        <button className={styles.voiceButton} type="button" onClick={startVoiceSearch} title={voiceCopy.start}>
          <Icon name="mic" className={styles.buttonIcon} />
          {voiceStatus || voiceCopy.start}
        </button>
        <button className="btn-primary" type="button" onClick={() => { setCitySuggestions([]); emit(); }}>
          {labels.button}
        </button>
      </div>

      <div className={styles.filters}>
        <div className={styles.pills}>
          {CATEGORIES.map(c => (
            <button
              key={c.value}
              type="button"
              className={`${styles.pill} ${category === c.value ? styles.active : ''}`}
              onClick={() => { setCategory(c.value); emit({ category: c.value }); }}
            >
              {c.value && <CategoryIcon category={CATEGORY_ICONS[c.value]} className={styles.pillIcon} />}
              {getCategoryLabel(labels, c.value, c.label)}
            </button>
          ))}
        </div>

        <div className={styles.selects}>
          <FilterMenu
            label={labels.anyMood}
            icon="compass"
            value={mood}
            options={moodOptions}
            onChange={(nextMood) => { setMood(nextMood); emit({ mood: nextMood }); }}
          />
          <FilterMenu
            label={labels.anyPrice}
            icon="bookmark"
            value={priceRange}
            options={priceOptions}
            onChange={(nextPrice) => { setPriceRange(nextPrice); emit({ priceRange: nextPrice }); }}
          />
          <FilterMenu
            label={labels.allCity}
            icon="map"
            value={city}
            options={cityOptions}
            onChange={(nextCity) => emit({ city: nextCity })}
          />
        </div>
      </div>
    </div>
  );
}
