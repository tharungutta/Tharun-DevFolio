/**
 * Consistent 1.5px-stroke Lucide-style SVG Icon Registry
 * + Handcrafted 3dicons-inspired Matte Isometric Core Emblem.
 */

const ICONS = {
  arrowUpRight:
    '<path d="M7 17L17 7"/><path d="M8 7h9v9"/>',
  arrowDown:
    '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
  arrowUp:
    '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
  arrowRight:
    '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  menu:
    '<line x1="4" y1="8" x2="20" y2="8"/><line x1="4" y1="16" x2="20" y2="16"/>',
  close:
    '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  code:
    '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  layers:
    '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  terminal:
    '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
  atom:
    '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"/>',
  grid:
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  compass:
    '<circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  pen:
    '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  gauge:
    '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  shield:
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  mail:
    '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  phone:
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mapPin:
    '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  linkedin:
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  github:
    '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  fileText:
    '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  copy:
    '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  check:
    '<polyline points="20 6 9 17 4 12"/>',
  externalLink:
    '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  home:
    '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  user:
    '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  cpu:
    '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M9 2v2M15 20v2M9 20v2M20 15h2M20 9h2M2 15h2M2 9h2"/>',
  folder:
    '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  award:
    '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  bell:
    '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  calendar:
    '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
};

/**
 * Returns an inline SVG icon string with uniform 1.5px stroke.
 * @param {string} name
 * @param {number} [size=18]
 * @param {string} [className="icon"]
 * @returns {string}
 */
export function iconSvg(name, size = 18, className = "icon") {
  const paths = ICONS[name] || ICONS.code;
  return `<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

/**
 * Custom TG Geometric Monogram SVG for navigation and footer.
 * Supports Anime.js stroke-dashoffset drawing via `.tg-stroke` paths.
 * @param {number} [size=34]
 * @returns {string}
 */
export function tgMonogramSvg(size = 34) {
  return `
    <svg class="tg-monogram-svg" width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="10" stroke="currentColor" stroke-opacity="0.22" stroke-width="1.25"/>
      <path class="tg-stroke" d="M10.5 15.5H25.5M18 15.5V34.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"/>
      <path class="tg-stroke tg-stroke--accent" d="M37.5 19.2C35.6 16.6 32.6 15.5 29.2 15.5C24 15.5 20.6 19.3 20.6 25C20.6 30.7 24 34.5 29.2 34.5C33.8 34.5 37.1 31.4 37.1 26.2H29.8" stroke="var(--accent-current, #B83E25)" stroke-width="2.4" stroke-linecap="square"/>
    </svg>
  `;
}

/**
 * 3dicons.co-inspired Matte Isometric Core Cube SVG for the Skills Observatory center.
 * Crafted cleanly in vector without external raster dependencies.
 * @returns {string}
 */
export function isometricCoreSvg() {
  return `
    <svg class="core-isometric-svg" width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="isoTop" x1="16" y1="8" x2="48" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F4F0E8"/>
          <stop offset="100%" stop-color="#D7CFC2"/>
        </linearGradient>
        <linearGradient id="isoLeft" x1="12" y1="22" x2="32" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#35312B"/>
          <stop offset="100%" stop-color="#1E1C19"/>
        </linearGradient>
        <linearGradient id="isoRight" x1="32" y1="24" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#E05D41"/>
          <stop offset="100%" stop-color="#A8361E"/>
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="56" rx="18" ry="4" fill="#000000" fill-opacity="0.45"/>
      <polygon points="32,8 54,20 32,32 10,20" fill="url(#isoTop)"/>
      <polygon points="10,20 32,32 32,53 10,41" fill="url(#isoLeft)"/>
      <polygon points="54,20 32,32 32,53 54,41" fill="url(#isoRight)"/>
      <polyline points="10,20 32,32 54,20" stroke="#FAF8F3" stroke-opacity="0.35" stroke-width="1"/>
      <line x1="32" y1="32" x2="32" y2="53" stroke="#141311" stroke-opacity="0.45" stroke-width="1"/>
    </svg>
  `;
}
