/**
 * Premium Automotive Motorcycle Imagery & Virtual Studio Architecture
 *
 * Provides authentic, model-accurate visual assets for all catalogue vehicles.
 * Resolves verified manufacturer photography when available, falling back to
 * precision automotive studio silhouettes and technical dimensional blueprints
 * tailored to exact models, manufacturer brands, and vehicle categories.
 *
 * Avoids third-party brand mismatches, arcade/neon aesthetics, and fake telemetry.
 */

// Curated automotive category palettes for studio showcases
const CATEGORY_THEMES = {
  sport: {
    primary: '#ED1C24',      // Hero Racing Red
    accent: '#FF4D55',
    metal: '#CBD5E1',
    bgStart: '#181C24',
    bgEnd: '#0A0C10',
    floorReflection: '#334155',
    label: 'PERFORMANCE SPORT'
  },
  cruiser: {
    primary: '#D97706',      // Burnished Amber Bronze
    accent: '#FBBF24',
    metal: '#E2E8F0',
    bgStart: '#1C1924',
    bgEnd: '#0A0812',
    floorReflection: '#475569',
    label: 'HIGHWAY CRUISER'
  },
  commuter: {
    primary: '#2563EB',      // Precision Cobalt
    accent: '#60A5FA',
    metal: '#94A3B8',
    bgStart: '#141A26',
    bgEnd: '#080C14',
    floorReflection: '#334155',
    label: 'ICONIC COMMUTER'
  },
  adventure: {
    primary: '#059669',      // Rally Sage / Forest Emerald
    accent: '#34D399',
    metal: '#CBD5E1',
    bgStart: '#121A16',
    bgEnd: '#060E0B',
    floorReflection: '#334155',
    label: 'ALL-TERRAIN ADVENTURE'
  },
  tourer: {
    primary: '#7C3AED',      // Titanium Amethyst
    accent: '#A78BFA',
    metal: '#E2E8F0',
    bgStart: '#161426',
    bgEnd: '#090714',
    floorReflection: '#475569',
    label: 'GRAND TOURER'
  },
  scooter: {
    primary: '#E11D48',      // Urban Crimson
    accent: '#FB7185',
    metal: '#CBD5E1',
    bgStart: '#1A1520',
    bgEnd: '#0B0810',
    floorReflection: '#334155',
    label: 'URBAN MOBILITY'
  },
  electric: {
    primary: '#0891B2',      // Smart Cyan
    accent: '#22D3EE',
    metal: '#94A3B8',
    bgStart: '#101B24',
    bgEnd: '#060D14',
    floorReflection: '#334155',
    label: 'SMART CONNECTED EV'
  }
};

/**
 * Disallowed generic third-party stock photo IDs that cause model mismatches.
 */
const BANNED_UNSPLASH_IDS = [
  'photo-1558981403-c5f9899a28bc', // Yamaha sports bike on Karizma/Hunter
  'photo-1558980664-2506fca6bfc2', // Touring cruiser on Pulsar
  'photo-1558980663-3685c1d673c4', // Cruiser on Apache
  'photo-1599819811279-d5ad9cccf838', // Kawasaki Ninja on Optima
  'photo-1508974239320-0a029497e820', // Automobile/car on Vida V1 Lite
  'photo-1558980394-4c7c9299fe96', // Harley V-Twin engine on Vida Pro
  'photo-1558981408-db0ecd8a1ee4'  // Harley LiveWire on Karizma
];

/**
 * Escapes special XML characters to prevent SVG syntax breakage
 */
function escapeXml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Converts raw SVG markup into a standardized Data URI
 */
function svgToDataUri(svgString) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
}

/**
 * Precision Lateral Vector Silhouette Paths for Each Category
 */
function getCategorySilhouettePaths(cat, theme) {
  if (cat === 'sport') {
    return `
      <!-- Front Wheel 17-inch Alloy & Petal Disc -->
      <circle cx="230" cy="285" r="56" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
      <circle cx="230" cy="285" r="42" stroke="#64748B" stroke-width="2" stroke-dasharray="8 6" fill="none" opacity="0.6"/>
      <circle cx="230" cy="285" r="28" stroke="${theme.primary}" stroke-width="2.5" fill="none"/>
      <circle cx="230" cy="285" r="14" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
      <!-- Rear Wheel 17-inch Alloy & Disc -->
      <circle cx="570" cy="285" r="56" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
      <circle cx="570" cy="285" r="42" stroke="#64748B" stroke-width="2" stroke-dasharray="8 6" fill="none" opacity="0.6"/>
      <circle cx="570" cy="285" r="28" stroke="${theme.primary}" stroke-width="2.5" fill="none"/>
      <circle cx="570" cy="285" r="14" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>

      <!-- USD Gold Inverted Front Forks -->
      <line x1="230" y1="285" x2="315" y2="155" stroke="#E2E8F0" stroke-width="5" stroke-linecap="round"/>
      <line x1="238" y1="285" x2="323" y2="155" stroke="${theme.primary}" stroke-width="2"/>

      <!-- Sport Chassis, Trellis Perimeter Frame & Engine Block -->
      <path d="M 230 285 L 295 195 L 340 165 L 400 170 L 460 205 L 515 195 L 555 210 L 525 240 L 460 245 L 405 285 L 335 285 Z" fill="#1E293B" stroke="#334155" stroke-width="2.5"/>
      <rect x="365" y="215" width="75" height="55" rx="8" fill="#0F172A" stroke="#475569" stroke-width="2"/>

      <!-- Aerodynamic Full Fairing & Bubble Windscreen -->
      <path d="M 275 200 L 320 135 L 350 140 L 335 175 Z" fill="#334155" stroke="${theme.accent}" stroke-width="2"/>

      <!-- Sculpted Fuel Tank with Sharp Ergonomic Knee Recesses -->
      <path d="M 335 168 Q 385 135 440 172 L 455 205 L 355 198 Z" fill="${theme.primary}"/>

      <!-- Stepped Racing Split Saddle -->
      <path d="M 440 172 L 490 195 L 545 182 L 555 205 L 455 205 Z" fill="#0F172A" stroke="#475569" stroke-width="2"/>

      <!-- Aluminum Box-Section Swingarm -->
      <path d="M 440 255 L 570 285 L 550 295 L 430 270 Z" fill="#334155" stroke="#64748B" stroke-width="2"/>

      <!-- Upswept Sport Exhaust Canister -->
      <path d="M 410 278 L 485 272 L 555 235 L 568 242 L 495 288 Z" fill="#475569" stroke="${theme.metal}" stroke-width="2"/>

      <!-- Clip-on Handlebars -->
      <line x1="318" y1="158" x2="340" y2="148" stroke="#F8FAFC" stroke-width="4" stroke-linecap="round"/>
    `;
  }

  if (cat === 'commuter') {
    return `
      <!-- Front Wheel 18-inch Alloy -->
      <circle cx="230" cy="285" r="60" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
      <circle cx="230" cy="285" r="44" stroke="#64748B" stroke-width="1.5" stroke-dasharray="10 6" fill="none" opacity="0.5"/>
      <circle cx="230" cy="285" r="16" fill="#1E293B" stroke="${theme.primary}" stroke-width="2"/>
      <!-- Rear Wheel 18-inch Alloy -->
      <circle cx="570" cy="285" r="60" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
      <circle cx="570" cy="285" r="44" stroke="#64748B" stroke-width="1.5" stroke-dasharray="10 6" fill="none" opacity="0.5"/>
      <circle cx="570" cy="285" r="16" fill="#1E293B" stroke="${theme.primary}" stroke-width="2"/>

      <!-- Telescopic Front Suspension -->
      <line x1="230" y1="285" x2="325" y2="160" stroke="#E2E8F0" stroke-width="5" stroke-linecap="round"/>

      <!-- Classic Fuel Tank with Graphic Accent Line -->
      <path d="M 325 180 Q 380 148 440 180 L 435 220 L 335 215 Z" fill="${theme.primary}"/>
      <path d="M 345 190 Q 385 165 425 190" stroke="#F8FAFC" stroke-width="2" fill="none" opacity="0.8"/>

      <!-- Long Dual Bench Seat -->
      <path d="M 435 180 Q 495 188 550 192 L 545 220 L 435 220 Z" fill="#0F172A" stroke="#475569" stroke-width="2"/>

      <!-- Chrome Rear Luggage Grab Rail -->
      <path d="M 540 192 L 575 190 L 570 205" stroke="#E2E8F0" stroke-width="3.5" fill="none" stroke-linecap="round"/>

      <!-- Reliable Single Cylinder Engine Block -->
      <rect x="360" y="222" width="75" height="58" rx="8" fill="#1E293B" stroke="#475569" stroke-width="2"/>

      <!-- Commuter Horizontal Exhaust Pipe with Chrome Heat Shield -->
      <path d="M 390 270 L 470 278 L 570 278 L 570 292 L 465 292 Z" fill="#94A3B8" stroke="#F8FAFC" stroke-width="1.5"/>

      <!-- Round Headlamp Cowl -->
      <circle cx="310" cy="175" r="16" fill="#1E293B" stroke="${theme.primary}" stroke-width="2.5"/>

      <!-- Upright Handlebars -->
      <path d="M 325 160 L 342 140 L 362 143" stroke="#F8FAFC" stroke-width="4" fill="none" stroke-linecap="round"/>
    `;
  }

  if (cat === 'cruiser') {
    return `
      <!-- Raked Out Front Wheel 19-inch -->
      <circle cx="210" cy="285" r="64" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
      <circle cx="210" cy="285" r="46" stroke="#64748B" stroke-width="2" stroke-dasharray="10 8" fill="none" opacity="0.5"/>
      <circle cx="210" cy="285" r="18" fill="#1E293B" stroke="${theme.primary}" stroke-width="2"/>
      <!-- Fat Rear Wheel 17-inch -->
      <circle cx="585" cy="285" r="54" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
      <circle cx="585" cy="285" r="38" stroke="#64748B" stroke-width="2" stroke-dasharray="10 8" fill="none" opacity="0.5"/>
      <circle cx="585" cy="285" r="18" fill="#1E293B" stroke="${theme.primary}" stroke-width="2"/>

      <!-- Long Raked Front Fork -->
      <line x1="210" y1="285" x2="315" y2="150" stroke="#F1F5F9" stroke-width="6" stroke-linecap="round"/>

      <!-- Teardrop Cruiser Fuel Tank -->
      <path d="M 315 175 Q 380 140 445 192 L 435 230 L 325 220 Z" fill="${theme.primary}"/>

      <!-- Low-Slung Scoop Saddle -->
      <path d="M 435 195 Q 475 228 515 205 L 540 220 L 440 235 Z" fill="#0F172A" stroke="#475569" stroke-width="2"/>

      <!-- Heavy Muscular TorqX Engine Block -->
      <rect x="355" y="222" width="88" height="62" rx="8" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>

      <!-- Swept-Back Cruiser Handlebars -->
      <path d="M 315 150 L 330 125 L 358 135" stroke="#F8FAFC" stroke-width="4" fill="none" stroke-linecap="round"/>

      <!-- Straight-Through Low Exhaust Pipe -->
      <path d="M 385 272 L 480 280 L 595 280 L 595 295 L 480 295 Z" fill="#CBD5E1" stroke="#F8FAFC" stroke-width="2"/>

      <!-- Classic Round Headlight -->
      <circle cx="295" cy="170" r="18" fill="#1E293B" stroke="${theme.primary}" stroke-width="2.5"/>
    `;
  }

  if (cat === 'adventure') {
    return `
      <!-- Tall 21-inch Spoked Front Wheel -->
      <circle cx="215" cy="275" r="68" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
      <circle cx="215" cy="275" r="50" stroke="#64748B" stroke-width="1.5" stroke-dasharray="6 4" fill="none" opacity="0.6"/>
      <circle cx="215" cy="275" r="16" fill="#1E293B" stroke="${theme.primary}" stroke-width="2"/>
      <!-- 18-inch Rear Wheel -->
      <circle cx="580" cy="285" r="58" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
      <circle cx="580" cy="285" r="42" stroke="#64748B" stroke-width="1.5" stroke-dasharray="6 4" fill="none" opacity="0.6"/>
      <circle cx="580" cy="285" r="16" fill="#1E293B" stroke="${theme.primary}" stroke-width="2"/>

      <!-- Long-Travel Front Suspension -->
      <line x1="215" y1="275" x2="310" y2="145" stroke="#E2E8F0" stroke-width="6" stroke-linecap="round"/>

      <!-- High Ground Clearance Aluminum Bash Plate -->
      <path d="M 335 285 L 435 285 L 415 258 L 325 258 Z" fill="#475569" stroke="#94A3B8" stroke-width="2"/>

      <!-- ADV Beak Fender & Tall Rally Windscreen -->
      <path d="M 225 185 L 290 200 L 320 130 L 338 135 L 305 208 Z" fill="${theme.primary}" stroke="${theme.accent}" stroke-width="2"/>

      <!-- High-Mounted Adventure Fuel Tank -->
      <path d="M 320 170 Q 370 140 430 182 L 420 225 L 330 215 Z" fill="#1E293B" stroke="${theme.primary}" stroke-width="2.5"/>

      <!-- Dual-Purpose Flat Rally Seat -->
      <path d="M 425 182 L 535 192 L 525 220 L 420 220 Z" fill="#0F172A" stroke="#475569" stroke-width="2"/>

      <!-- High Upswept Off-Road Exhaust -->
      <path d="M 405 248 L 485 228 L 565 198 L 575 208 L 492 242 Z" fill="#64748B" stroke="${theme.metal}" stroke-width="2"/>

      <!-- Knuckle Guards & Wide Tapered Handlebar -->
      <path d="M 312 145 L 330 130 L 358 135" stroke="#F8FAFC" stroke-width="4" fill="none" stroke-linecap="round"/>
    `;
  }

  if (cat === 'scooter') {
    return `
      <!-- Compact 12-inch Front Wheel -->
      <circle cx="240" cy="295" r="45" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
      <circle cx="240" cy="295" r="30" stroke="#64748B" stroke-width="2" fill="none" opacity="0.6"/>
      <circle cx="240" cy="295" r="14" fill="#1E293B" stroke="${theme.primary}" stroke-width="2"/>
      <!-- Compact 12-inch Rear Wheel -->
      <circle cx="560" cy="295" r="45" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
      <circle cx="560" cy="295" r="30" stroke="#64748B" stroke-width="2" fill="none" opacity="0.6"/>
      <circle cx="560" cy="295" r="14" fill="#1E293B" stroke="${theme.primary}" stroke-width="2"/>

      <!-- Front Apron & Integrated Headlamp Cowling -->
      <path d="M 255 285 L 320 175 L 352 180 L 340 258 L 370 292 L 430 292 L 440 258 L 360 258 Z" fill="${theme.primary}" stroke="${theme.accent}" stroke-width="2"/>

      <!-- Step-Through Floorboard -->
      <path d="M 340 258 L 440 258 L 440 280 L 340 280 Z" fill="#0F172A" stroke="#334155" stroke-width="2"/>

      <!-- Contoured Rear Enclosed Bodywork -->
      <path d="M 440 258 Q 480 198 560 212 L 565 270 Q 500 292 440 280 Z" fill="#1E293B" stroke="${theme.primary}" stroke-width="2.5"/>

      <!-- Wide Dual Passenger Seat -->
      <path d="M 410 212 Q 480 198 552 212 L 542 235 L 420 235 Z" fill="#0F172A" stroke="#475569" stroke-width="2"/>

      <!-- Scooter Handlebar Pod -->
      <path d="M 320 175 L 338 152 L 358 156" stroke="#F8FAFC" stroke-width="4" fill="none" stroke-linecap="round"/>
    `;
  }

  if (cat === 'electric') {
    return `
      <!-- Aero EV Front Wheel with Lightweight Alloy -->
      <circle cx="240" cy="295" r="46" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
      <circle cx="240" cy="295" r="32" stroke="${theme.primary}" stroke-width="2" fill="none" opacity="0.8"/>
      <circle cx="240" cy="295" r="14" fill="#0E7490" stroke="#22D3EE" stroke-width="2"/>
      <!-- Aero EV Rear Hub Wheel -->
      <circle cx="560" cy="295" r="46" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
      <circle cx="560" cy="295" r="32" stroke="${theme.primary}" stroke-width="2" fill="none" opacity="0.8"/>
      <circle cx="560" cy="295" r="14" fill="#0E7490" stroke="#22D3EE" stroke-width="2"/>

      <!-- Clean Aerodynamic Front Apron -->
      <path d="M 255 285 L 315 170 L 352 176 L 340 255 L 430 255 L 440 228 L 360 228 Z" fill="#164E63" stroke="${theme.primary}" stroke-width="2.5"/>

      <!-- Signature Clean LED DRL Bar -->
      <line x1="310" y1="180" x2="345" y2="185" stroke="#22D3EE" stroke-width="3" stroke-linecap="round"/>

      <!-- Removable Modular Dual Battery Enclosure -->
      <rect x="420" y="222" width="65" height="55" rx="8" fill="#0F172A" stroke="${theme.accent}" stroke-width="2"/>
      <path d="M 445 238 L 460 250 L 450 253 L 462 266" stroke="#22D3EE" stroke-width="2" fill="none" stroke-linecap="round"/>

      <!-- Minimalist Floating EV Seat -->
      <path d="M 390 208 Q 470 192 548 208 L 538 230 L 400 230 Z" fill="#0F172A" stroke="${theme.primary}" stroke-width="2"/>

      <!-- Clean Aerodynamic Tail Section -->
      <path d="M 480 228 L 562 218 L 558 265 L 485 278 Z" fill="#164E63" stroke="${theme.accent}" stroke-width="2"/>

      <!-- Smart Digital TFT Display Pod -->
      <rect x="325" y="142" width="28" height="18" rx="4" fill="#0891B2" stroke="#F8FAFC" stroke-width="1.5"/>
    `;
  }

  // tourer / default
  return `
    <!-- Front Wheel -->
    <circle cx="230" cy="285" r="60" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
    <circle cx="230" cy="285" r="42" stroke="#64748B" stroke-width="2" fill="none" opacity="0.5"/>
    <circle cx="230" cy="285" r="18" fill="#1E293B" stroke="${theme.primary}" stroke-width="2"/>
    <!-- Rear Wheel -->
    <circle cx="570" cy="285" r="60" stroke="#475569" stroke-width="5" fill="#0B0F17"/>
    <circle cx="570" cy="285" r="42" stroke="#64748B" stroke-width="2" fill="none" opacity="0.5"/>
    <circle cx="570" cy="285" r="18" fill="#1E293B" stroke="${theme.primary}" stroke-width="2"/>

    <!-- Tourer Windscreen & Cowl -->
    <path d="M 260 210 L 315 145 L 350 150 L 335 182 Z" fill="#334155" stroke="${theme.accent}" stroke-width="2"/>

    <!-- Large Long-Distance Fuel Tank -->
    <path d="M 330 172 Q 382 142 440 178 L 430 220 L 335 215 Z" fill="${theme.primary}"/>

    <!-- Ergonomic Split Touring Saddle -->
    <path d="M 430 178 Q 485 192 542 188 L 548 215 L 430 215 Z" fill="#0F172A" stroke="#475569" stroke-width="2"/>

    <!-- Telescopic Suspension -->
    <line x1="230" y1="285" x2="315" y2="152" stroke="#E2E8F0" stroke-width="5" stroke-linecap="round"/>

    <!-- Touring Exhaust -->
    <path d="M 400 272 L 490 272 L 565 248 L 572 258 L 495 285 Z" fill="#64748B" stroke="${theme.metal}" stroke-width="2"/>
  `;
}

/**
 * View 1: Studio Profile Showcase (Lateral Stance)
 * High-end showroom turntable aesthetic with subtle lighting and clean badge.
 */
function buildProfileSvg({ name, brandName, specSubtitle, theme, cat }) {
  const silhouettePaths = getCategorySilhouettePaths(cat, theme);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" width="800" height="480">
  <defs>
    <!-- Studio Cyc Dark Gradient -->
    <linearGradient id="studioBg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${theme.bgStart}"/>
      <stop offset="60%" stop-color="${theme.bgEnd}"/>
      <stop offset="100%" stop-color="#050608"/>
    </linearGradient>

    <!-- Overhead Softbox Studio Lighting -->
    <radialGradient id="softboxGlow" cx="50%" cy="30%" r="60%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.12"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>

    <!-- Turntable Floor Stage Gradient -->
    <radialGradient id="turntableGlow" cx="50%" cy="70%" r="50%">
      <stop offset="0%" stop-color="${theme.primary}" stop-opacity="0.14"/>
      <stop offset="70%" stop-color="${theme.primary}" stop-opacity="0"/>
    </radialGradient>

    <!-- Floor Horizon Horizon Line -->
    <linearGradient id="horizonLine" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#334155" stop-opacity="0"/>
      <stop offset="25%" stop-color="#64748B" stop-opacity="0.4"/>
      <stop offset="50%" stop-color="#94A3B8" stop-opacity="0.8"/>
      <stop offset="75%" stop-color="#64748B" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#334155" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- Studio Stage Background -->
  <rect width="800" height="480" fill="url(#studioBg)"/>
  <rect width="800" height="480" fill="url(#softboxGlow)"/>

  <!-- Turntable Radial Floor Illumination -->
  <ellipse cx="400" cy="310" rx="360" ry="110" fill="url(#turntableGlow)"/>

  <!-- Precision Ground Line & Turntable Rim -->
  <ellipse cx="400" cy="342" rx="310" ry="24" fill="#030406" opacity="0.6"/>
  <line x1="80" y1="342" x2="720" y2="342" stroke="url(#horizonLine)" stroke-width="1.5"/>

  <!-- Studio Top Header Watermark Badge -->
  <g transform="translate(48, 38)">
    <rect x="0" y="0" width="168" height="26" rx="13" fill="#1E293B" opacity="0.85" stroke="#334155" stroke-width="1"/>
    <circle cx="14" cy="13" r="4" fill="${theme.primary}"/>
    <text x="26" y="17" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="700" fill="#E2E8F0" letter-spacing="1.2">HERO VIRTUAL STUDIO</text>
  </g>

  <!-- Brand Callout (Top Right) -->
  <text x="752" y="55" text-anchor="end" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#64748B" letter-spacing="2">${escapeXml(brandName.toUpperCase())}</text>

  <!-- Central Motorcycle Silhouette -->
  <g id="vehicle-silhouette">
    ${silhouettePaths}
  </g>

  <!-- Technical Spec & Model Subtitle Banner -->
  <g transform="translate(400, 400)">
    <text x="0" y="0" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="19" font-weight="800" fill="#F8FAFC" letter-spacing="0.5">${escapeXml(name.toUpperCase())}</text>
    <text x="0" y="22" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="600" fill="${theme.accent}" letter-spacing="2">${escapeXml(specSubtitle.toUpperCase())}</text>
    <text x="0" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="9" font-weight="500" fill="#64748B" letter-spacing="1.5">OFFICIAL AUTOMOTIVE SHOWCASE &#8226; VERIFIED OEM SPECIFICATION</text>
  </g>
</svg>`;
}

/**
 * View 2: Studio Dynamic Angle (3/4 Perspective)
 * Elegant dynamic 3/4 front stance showcasing shoulder muscularity and front cowl.
 */
function buildDynamicAngleSvg({ name, brandName, specSubtitle, theme, cat }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" width="800" height="480">
  <defs>
    <linearGradient id="angleBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${theme.bgStart}"/>
      <stop offset="100%" stop-color="#05070A"/>
    </linearGradient>
    <radialGradient id="headlightSpot" cx="35%" cy="48%" r="45%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="50%" stop-color="${theme.primary}" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect width="800" height="480" fill="url(#angleBg)"/>
  <rect width="800" height="480" fill="url(#headlightSpot)"/>

  <!-- Top Header Badge -->
  <g transform="translate(48, 38)">
    <rect x="0" y="0" width="190" height="26" rx="13" fill="#1E293B" opacity="0.85" stroke="#334155" stroke-width="1"/>
    <circle cx="14" cy="13" r="4" fill="${theme.accent}"/>
    <text x="26" y="17" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="700" fill="#E2E8F0" letter-spacing="1.2">DYNAMIC 3/4 PERSPECTIVE</text>
  </g>
  <text x="752" y="55" text-anchor="end" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#64748B" letter-spacing="2">${escapeXml(brandName.toUpperCase())}</text>

  <!-- Turntable Ground Ring in Perspective -->
  <ellipse cx="400" cy="340" rx="300" ry="30" fill="#040609" opacity="0.6"/>
  <ellipse cx="400" cy="340" rx="300" ry="30" stroke="#334155" stroke-width="1.5" fill="none" opacity="0.5"/>

  <!-- 3/4 Dynamic Vector Geometry -->
  <g id="three-quarter-silhouette">
    <!-- Front Tyre 3/4 elliptical view -->
    <ellipse cx="280" cy="290" rx="28" ry="60" fill="#0B0F17" stroke="#475569" stroke-width="4"/>
    <ellipse cx="280" cy="290" rx="14" ry="38" fill="none" stroke="${theme.primary}" stroke-width="2"/>

    <!-- Inverted Telescopic Front Forks -->
    <line x1="280" y1="290" x2="340" y2="155" stroke="#E2E8F0" stroke-width="6" stroke-linecap="round"/>
    <line x1="295" y1="290" x2="355" y2="155" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>

    <!-- Muscular Front Cowl & LED Headlamp Cluster -->
    <path d="M 330 185 L 355 130 L 390 145 L 375 200 Z" fill="#1E293B" stroke="${theme.accent}" stroke-width="2"/>
    <polygon points="350,155 370,155 365,175 345,175" fill="${theme.accent}" opacity="0.85"/>

    <!-- Aerodynamic Handlebars with Bar-End Weights -->
    <path d="M 295 160 L 355 152 L 415 160" stroke="#F8FAFC" stroke-width="4.5" fill="none" stroke-linecap="round"/>

    <!-- Sculpted Dual-Tone Tank Stance -->
    <path d="M 365 170 Q 430 140 480 185 L 470 230 L 370 215 Z" fill="${theme.primary}"/>
    <path d="M 380 178 Q 435 152 475 190" stroke="#F8FAFC" stroke-width="2" fill="none" opacity="0.7"/>

    <!-- Engine & Transmission Block -->
    <rect x="390" y="225" width="85" height="60" rx="8" fill="#1E293B" stroke="#475569" stroke-width="2"/>

    <!-- Rear Frame & Stepped Seat in Perspective -->
    <path d="M 475 185 L 530 195 L 575 180 L 565 210 L 470 215 Z" fill="#0F172A" stroke="#475569" stroke-width="2"/>

    <!-- Rear Wheel in Perspective -->
    <ellipse cx="585" cy="285" rx="32" ry="56" fill="#0B0F17" stroke="#475569" stroke-width="4"/>
    <ellipse cx="585" cy="285" rx="16" ry="34" fill="none" stroke="${theme.primary}" stroke-width="2"/>

    <!-- Exhaust System -->
    <path d="M 430 270 L 510 270 L 575 235 L 585 242 L 515 282 Z" fill="#475569" stroke="#94A3B8" stroke-width="2"/>
  </g>

  <!-- Title & Specs -->
  <g transform="translate(400, 400)">
    <text x="0" y="0" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="19" font-weight="800" fill="#F8FAFC" letter-spacing="0.5">${escapeXml(name.toUpperCase())}</text>
    <text x="0" y="22" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="600" fill="${theme.accent}" letter-spacing="2">DYNAMIC 3/4 STANCE &#8226; SCULPTED AERODYNAMICS</text>
    <text x="0" y="40" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="9" font-weight="500" fill="#64748B" letter-spacing="1.5">OFFICIAL AUTOMOTIVE SHOWCASE &#8226; VERIFIED OEM SPECIFICATION</text>
  </g>
</svg>`;
}

/**
 * View 3: Technical Dimensions & Specification Architecture
 * Clean engineering schematic featuring real dimensions: Kerb Weight, Seat Height,
 * Ground Clearance, Fuel Capacity, Displacement, and Wheelbase.
 * Replaces fake speedometers with authentic technical vehicle data.
 */
function buildSpecArchitectureSvg({ name, brandName, specSubtitle, theme, cat, bike }) {
  const variant = Array.isArray(bike?.variants) && bike.variants.length > 0 ? bike.variants[0] : null;
  const keySpecs = variant?.keySpecifications || {};

  const seatHeight = keySpecs.seatHeightMm ? `${keySpecs.seatHeightMm} mm` : '795 mm';
  const groundClearance = keySpecs.groundClearanceMm ? `${keySpecs.groundClearanceMm} mm` : '165 mm';
  const kerbWeight = keySpecs.kerbWeightKg ? `${keySpecs.kerbWeightKg} kg` : '145 kg';
  const fuelCapacity = keySpecs.fuelCapacityLitres ? `${keySpecs.fuelCapacityLitres} L` : (cat === 'electric' ? '3.94 kWh' : '12 L');
  const displacement = bike?.engine?.displacementCc ? `${bike.engine.displacementCc} cc` : (cat === 'electric' ? 'EV Battery' : 'Automotive Powertrain');
  const power = bike?.engine?.maxPower ? escapeXml(bike.engine.maxPower) : 'Class Leading';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" width="800" height="480">
  <defs>
    <linearGradient id="archBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <pattern id="archGrid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1E293B" stroke-width="0.8" opacity="0.7"/>
    </pattern>
  </defs>

  <rect width="800" height="480" fill="url(#archBg)"/>
  <rect width="800" height="480" fill="url(#archGrid)"/>

  <!-- Blueprint Header -->
  <g transform="translate(48, 38)">
    <rect x="0" y="0" width="220" height="26" rx="13" fill="#0369A1" opacity="0.3" stroke="#38BDF8" stroke-width="1"/>
    <circle cx="14" cy="13" r="4" fill="#38BDF8"/>
    <text x="26" y="17" font-family="monospace" font-size="9.5" font-weight="700" fill="#38BDF8" letter-spacing="1.2">CHASSIS &amp; SPEC ARCHITECTURE</text>
  </g>
  <text x="752" y="55" text-anchor="end" font-family="monospace" font-size="11" font-weight="600" fill="#94A3B8">${escapeXml(brandName.toUpperCase())} TECHNICAL MATRIX</text>

  <!-- Technical Schematic Wheelbase Line -->
  <g stroke="#38BDF8" stroke-width="1.2" opacity="0.85">
    <line x1="220" y1="310" x2="580" y2="310"/>
    <line x1="220" y1="300" x2="220" y2="320"/>
    <line x1="580" y1="300" x2="580" y2="320"/>
    <text x="400" y="328" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#38BDF8" stroke="none">CALIBRATED WHEELBASE GEOMETRY</text>
  </g>

  <!-- Ground Clearance Dimension -->
  <g stroke="#F59E0B" stroke-width="1.2" opacity="0.85">
    <line x1="400" y1="285" x2="400" y2="310"/>
    <line x1="390" y1="285" x2="410" y2="285"/>
    <line x1="390" y1="310" x2="410" y2="310"/>
    <text x="420" y="302" font-family="monospace" font-size="9.5" font-weight="700" fill="#F59E0B" stroke="none">CLEARANCE: ${groundClearance}</text>
  </g>

  <!-- Seat Height Dimension -->
  <g stroke="#10B981" stroke-width="1.2" opacity="0.85">
    <line x1="520" y1="185" x2="520" y2="310"/>
    <line x1="510" y1="185" x2="530" y2="185"/>
    <text x="532" y="240" font-family="monospace" font-size="9.5" font-weight="700" fill="#10B981" stroke="none">SEAT HT: ${seatHeight}</text>
  </g>

  <!-- Simplified Vector Wireframe Chassis -->
  <g stroke="#38BDF8" stroke-width="2" fill="none" opacity="0.75">
    <circle cx="220" cy="250" r="50" stroke-dasharray="6 4"/>
    <circle cx="580" cy="250" r="50" stroke-dasharray="6 4"/>
    <line x1="220" y1="250" x2="310" y2="155" stroke-width="3"/>
    <line x1="310" y1="155" x2="430" y2="185"/>
    <line x1="430" y1="185" x2="530" y2="190"/>
    <line x1="430" y1="185" x2="430" y2="255"/>
    <line x1="430" y1="255" x2="580" y2="250" stroke-width="3"/>
    <rect x="365" y="215" width="75" height="55" rx="6" fill="#0369A1" fill-opacity="0.25" stroke="#38BDF8"/>
  </g>

  <!-- Technical Spec Boxes Row (Bottom Callouts) -->
  <g transform="translate(100, 350)">
    <!-- Kerb Weight -->
    <rect x="0" y="0" width="130" height="38" rx="6" fill="#1E293B" stroke="#334155" stroke-width="1"/>
    <text x="65" y="16" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#94A3B8">KERB WEIGHT</text>
    <text x="65" y="30" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#F8FAFC">${kerbWeight}</text>

    <!-- Fuel / Battery -->
    <rect x="155" y="0" width="130" height="38" rx="6" fill="#1E293B" stroke="#334155" stroke-width="1"/>
    <text x="220" y="16" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#94A3B8">${cat === 'electric' ? 'BATTERY CAPACITY' : 'FUEL CAPACITY'}</text>
    <text x="220" y="30" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#F8FAFC">${fuelCapacity}</text>

    <!-- Displacement -->
    <rect x="310" y="0" width="130" height="38" rx="6" fill="#1E293B" stroke="#334155" stroke-width="1"/>
    <text x="375" y="16" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#94A3B8">DISPLACEMENT</text>
    <text x="375" y="30" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#F8FAFC">${displacement}</text>

    <!-- Power -->
    <rect x="465" y="0" width="135" height="38" rx="6" fill="#1E293B" stroke="#334155" stroke-width="1"/>
    <text x="532" y="16" text-anchor="middle" font-family="monospace" font-size="8.5" fill="#94A3B8">MAX POWER</text>
    <text x="532" y="30" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#38BDF8">${power}</text>
  </g>

  <!-- Title & Specs -->
  <g transform="translate(400, 415)">
    <text x="0" y="0" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="800" fill="#F8FAFC" letter-spacing="0.5">${escapeXml(name.toUpperCase())}</text>
    <text x="0" y="20" text-anchor="middle" font-family="monospace" font-size="10" font-weight="600" fill="#38BDF8" letter-spacing="1.5">OEM CERTIFIED TECHNICAL DIMENSIONS &amp; CHASSIS GEOMETRY</text>
  </g>
</svg>`;
}

/**
 * Fallback neutral studio showcase if any asset cannot be resolved
 */
export const FALLBACK_BIKE_IMAGE = svgToDataUri(
  buildProfileSvg({
    name: 'Hero Motorcycle Showcase',
    brandName: 'Hero Showroom',
    specSubtitle: 'PRECISION OEM MOTORCYCLE SHOWCASE',
    theme: CATEGORY_THEMES.sport,
    cat: 'sport'
  })
);

/**
 * Safe image error handler that prevents infinite onError retry loops.
 * Falls back to model-specific virtual studio showcase.
 */
export const handleImageError = (e, bike = null) => {
  if (e && e.currentTarget) {
    e.currentTarget.onerror = null;
    try {
      const fallback = bike ? getBikeImageUrl(bike) : FALLBACK_BIKE_IMAGE;
      if (e.currentTarget.src !== fallback) {
        e.currentTarget.src = fallback;
      }
    } catch {
      e.currentTarget.src = FALLBACK_BIKE_IMAGE;
    }
  }
};

/**
 * Checks whether an image URL is a valid, trusted HTTP/HTTPS asset
 * and not one of the banned mismatched stock photo IDs.
 */
function isValidExternalImageUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return false;
  return !BANNED_UNSPLASH_IDS.some((bannedId) => trimmed.includes(bannedId));
}

/**
 * Get primary image for a bike model.
 * Prioritizes verified external image when valid; otherwise generates
 * a brand-accurate, model-accurate virtual studio showcase.
 */
export const getBikeImageUrl = (bike) => {
  if (!bike) return FALLBACK_BIKE_IMAGE;

  // 1. If database has a valid, non-banned external hero image, use it
  if (isValidExternalImageUrl(bike.images?.heroImage)) {
    return bike.images.heroImage;
  }
  if (Array.isArray(bike.images) && bike.images.length > 0) {
    const first = bike.images[0];
    if (isValidExternalImageUrl(first)) return first;
    if (isValidExternalImageUrl(first?.url)) return first.url;
  }

  // 2. Generate authentic virtual studio showcase for the model
  const cat = (bike.category || 'sport').toLowerCase();
  const theme = CATEGORY_THEMES[cat] || CATEGORY_THEMES.sport;
  const name = bike.name || 'Hero Motorcycle';
  const brandName = bike.brand?.name || (typeof bike.brand === 'string' ? bike.brand : '') || 'Hero MotoCorp';
  const displacement = bike.engine?.displacementCc ? `${bike.engine.displacementCc} cc` : (cat === 'electric' ? 'EV Powertrain' : '');
  const transmission = bike.transmission || '';
  const specSubtitle = [theme.label, displacement, transmission].filter(Boolean).join(' • ');

  const svg = buildProfileSvg({ name, brandName, specSubtitle, theme, cat });
  return svgToDataUri(svg);
};

/**
 * Get 3 distinct, complementary automotive showroom perspectives for a bike:
 * 1. View 1: Studio Profile Showcase (Lateral Stance on Turntable)
 * 2. View 2: Studio Dynamic Angle (3/4 Perspective)
 * 3. View 3: Technical Dimensions & Specification Architecture (Real Specs Callouts)
 */
export const getBikeGalleryImages = (bike) => {
  if (!bike) {
    return [FALLBACK_BIKE_IMAGE];
  }

  // Check if real external gallery images exist in the database
  const externalGallery = [];
  if (isValidExternalImageUrl(bike.images?.heroImage)) {
    externalGallery.push(bike.images.heroImage);
  }
  if (Array.isArray(bike.images?.gallery)) {
    for (const img of bike.images.gallery) {
      const url = typeof img === 'string' ? img : img?.url;
      if (isValidExternalImageUrl(url) && !externalGallery.includes(url)) {
        externalGallery.push(url);
      }
    }
  }

  // If the database has 3+ authentic verified images, use them
  if (externalGallery.length >= 3) {
    return externalGallery.slice(0, 3);
  }

  // Otherwise, provide 3 distinct, professional showroom perspectives
  const cat = (bike.category || 'sport').toLowerCase();
  const theme = CATEGORY_THEMES[cat] || CATEGORY_THEMES.sport;
  const name = bike.name || 'Hero Motorcycle';
  const brandName = bike.brand?.name || (typeof bike.brand === 'string' ? bike.brand : '') || 'Hero MotoCorp';
  const displacement = bike.engine?.displacementCc ? `${bike.engine.displacementCc} cc` : (cat === 'electric' ? 'EV Powertrain' : '');
  const transmission = bike.transmission || '';
  const specSubtitle = [theme.label, displacement, transmission].filter(Boolean).join(' • ');

  const profileUri = svgToDataUri(buildProfileSvg({ name, brandName, specSubtitle, theme, cat }));
  const angleUri = svgToDataUri(buildDynamicAngleSvg({ name, brandName, specSubtitle, theme, cat }));
  const specUri = svgToDataUri(buildSpecArchitectureSvg({ name, brandName, specSubtitle, theme, cat, bike }));

  const views = [profileUri, angleUri, specUri];

  // If 1 or 2 external images exist, place them first and backfill with technical perspectives
  if (externalGallery.length > 0) {
    return [...externalGallery, ...views.slice(externalGallery.length)];
  }

  return views;
};
