const ICON_PATHS = {
  map: (
    <>
      <path d="M9 18l-5-2V4l5 2 6-2 5 2v12l-5-2-6 2Z" />
      <path d="M9 6v12M15 4v12" />
    </>
  ),
  grid: (
    <>
      <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
    </>
  ),
  grid2: (
    <>
      <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" />
    </>
  ),
  home: (
    <>
      <path d="M3 11.5 12 4l9 7.5" />
      <path d="M5 10.5V20h14v-9.5" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  moon: (
    <path d="M20 15.4A8.2 8.2 0 0 1 8.6 4a7.2 7.2 0 1 0 11.4 11.4Z" />
  ),
  menu: (
    <>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </>
  ),
  heart: (
    <path d="M20.4 5.6a5.3 5.3 0 0 0-7.5 0L12 6.5l-.9-.9a5.3 5.3 0 0 0-7.5 7.5L12 21.5l8.4-8.4a5.3 5.3 0 0 0 0-7.5Z" />
  ),
  pin: (
    <>
      <path d="M12 21s7-5.2 7-12A7 7 0 0 0 5 9c0 6.8 7 12 7 12Z" />
      <circle cx="12" cy="9" r="2.2" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="6" r="2" />
      <path d="M8 18h4a4 4 0 0 0 0-8h-1a4 4 0 0 1 0-8h5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </>
  ),
  star: (
    <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
  ),
  flag: (
    <>
      <path d="M5 21V4" />
      <path d="M5 4h12l-2 4 2 4H5" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  message: (
    <>
      <path d="M4 5h16v11H8l-4 4V5Z" />
      <path d="M8 9h8M8 13h5" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  bookmark: (
    <path d="M6 4h12v17l-6-3.5L6 21V4Z" />
  ),
  camera: (
    <>
      <path d="M4 8h4l1.5-2h5L16 8h4v11H4V8Z" />
      <circle cx="12" cy="13.5" r="3" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3v4M16 3v4M4 10h16" />
    </>
  ),
  'arrow-left': (
    <path d="M19 12H5M5 12l7 7M5 12l7-7" />
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  coffee: (
    <>
      <path d="M5 8h11v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8Z" />
      <path d="M16 9h1.5a2.5 2.5 0 0 1 0 5H16M8 4v2M12 4v2" />
    </>
  ),
  restaurant: (
    <>
      <path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 3v18M14 3h3a3 3 0 0 1 0 6h-3" />
    </>
  ),
  hotel: (
    <>
      <path d="M4 21V5h10a4 4 0 0 1 4 4v12" />
      <path d="M4 12h16M8 9h3M8 16h3M15 16h1" />
    </>
  ),
  beach: (
    <>
      <path d="M3 19c3-2 6-2 9 0s6 2 9 0" />
      <path d="M12 17V8" />
      <path d="M5 10a9 9 0 0 1 14 0c-4-2-9-2-14 0Z" />
    </>
  ),
  park: (
    <>
      <path d="M12 21v-8" />
      <path d="M7 13a5 5 0 1 1 10 0H7Z" />
      <path d="M9 17h6" />
    </>
  ),
  parking: (
    <>
      <path d="M7 21V3h6a5 5 0 0 1 0 10H7" />
    </>
  ),
  mall: (
    <>
      <path d="M6 8h12l-1 13H7L6 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </>
  ),
  attraction: (
    <>
      <path d="M4 21h16M6 18V9M10 18V9M14 18V9M18 18V9" />
      <path d="m3 9 9-6 9 6H3Z" />
    </>
  ),
  fastfood: (
    <>
      <path d="M5 11h14l-1 10H6L5 11Z" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4M9 4h6" />
    </>
  ),
};

export function Icon({ name, filled = false, className = '', title }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {title && <title>{title}</title>}
      {ICON_PATHS[name] || ICON_PATHS.pin}
    </svg>
  );
}

export function CategoryIcon({ category, className = '' }) {
  return <Icon name={category || 'pin'} className={className} title={category} />;
}

export function categoryIconSvg(category) {
  const paths = {
    cafe: '<path d="M5 8h11v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V8Z"/><path d="M16 9h1.5a2.5 2.5 0 0 1 0 5H16M8 4v2M12 4v2"/>',
    restaurant: '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 3v18M14 3h3a3 3 0 0 1 0 6h-3"/>',
    hotel: '<path d="M4 21V5h10a4 4 0 0 1 4 4v12"/><path d="M4 12h16M8 9h3M8 16h3M15 16h1"/>',
    beach: '<path d="M3 19c3-2 6-2 9 0s6 2 9 0"/><path d="M12 17V8"/><path d="M5 10a9 9 0 0 1 14 0c-4-2-9-2-14 0Z"/>',
    park: '<path d="M12 21v-8"/><path d="M7 13a5 5 0 1 1 10 0H7Z"/><path d="M9 17h6"/>',
    parking: '<path d="M7 21V3h6a5 5 0 0 1 0 10H7"/>',
    mall: '<path d="M6 8h12l-1 13H7L6 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    attraction: '<path d="M4 21h16M6 18V9M10 18V9M14 18V9M18 18V9"/><path d="m3 9 9-6 9 6H3Z"/>',
    fastfood: '<path d="M5 11h14l-1 10H6L5 11Z"/><path d="M7 11V7a5 5 0 0 1 10 0v4M9 4h6"/>',
  };

  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${paths[category] || '<path d="M12 21s7-5.2 7-12A7 7 0 0 0 5 9c0 6.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.2"/>'}</svg>`;
}
