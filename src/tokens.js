// ============================================================
// FRONTLINES EDUTECH — DESIGN SYSTEM TOKENS
// Centralized source of truth for all design values.
// To revert: delete this file and restore component imports.
// ============================================================

export const spacing = {
  0:   0,
  1:   4,
  2:   8,
  3:  16,
  4:  24,
  5:  32,
  6:  40,
  7:  48,
  8:  64,
  9:  80,
  // Named aliases
  xs:   4,
  sm:   8,
  md:  16,
  lg:  24,
  xl:  32,
  xl2: 40,
  xl3: 48,
  xl4: 64,
  xl5: 80,
  // Layout
  sectionV:    80,   // vertical section padding desktop
  containerH:  82,   // horizontal container padding (matches Figma 82px)
  cardPad:     24,   // default card padding
  cardPadLg:   32,   // large card padding
  cardGap:     24,   // gap between cards
}

export const typography = {
  // Font families
  fontInter:  "'Inter', sans-serif",
  fontOnest:  "'Onest', sans-serif",
  fontSora:   "'Sora', sans-serif",

  // New Standardized Typography Scale
  display:  { fontSize: 88, fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.05em' },
  h1:       { fontSize: 54, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em' },
  h2:       { fontSize: 40, fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.03em' },
  h3:       { fontSize: 24, fontWeight: 700, lineHeight: 1.3, letterSpacing: '-0.02em' },
  h4:       { fontSize: 18, fontWeight: 700, lineHeight: 1.4, letterSpacing: '-0.01em' },
  
  // UI & Content
  bodyLg:   { fontSize: 18, fontWeight: 400, lineHeight: 1.6 },
  body:     { fontSize: 16, fontWeight: 500, lineHeight: 1.6 },
  bodySm:   { fontSize: 14, fontWeight: 500, lineHeight: 1.5 },
  small:    { fontSize: 12, fontWeight: 600, lineHeight: 1.4 },
  mini:     { fontSize: 10, fontWeight: 800, lineHeight: 1.2, letterSpacing: '0.05em' },

  // Specialized Application Tokens
  badge:    { fontSize: 13, fontWeight: 800, letterSpacing: '1.5px', textTransform: 'uppercase' },
  cardTitle:{ fontSize: 16, fontWeight: 800, letterSpacing: '-0.01em' },
}

export const colors = {
  // Primary (Uses CSS Variables for dynamic theme switching)
  primary:      'var(--primary)',
  primaryDark:  'var(--primary-dark)',
  primary10:    'var(--primary-10)',
  primary20:    'var(--primary-20)',
  primaryGrad:  'var(--primary-grad)',
  primaryGradB: 'var(--primary-grad-b)',

  // Success
  success:      '#16A34A',
  success10:    'rgba(22,163,74,0.10)',
  success20:    'rgba(22,163,74,0.20)',

  // Danger
  danger:       '#EF4444',
  danger10:     'rgba(239,68,68,0.10)',
  danger20:     'rgba(239,68,68,0.20)',

  // Neutrals
  textDark:     '#0F172A',
  textMid:      '#10172E',
  textMuted:    '#64748B',
  textLight:    '#94A3B8',
  textWhite:    '#FFFFFF',

  // Accents (New)
  neonCyan:     '#22D3EE',
  neonIndigo:   '#818CF8',
  glass:        'rgba(255, 255, 255, 0.05)',
  glassDark:    'rgba(0, 0, 0, 0.05)',

  // Backgrounds
  bgWhite:      '#FFFFFF',
  bgLight:      '#F8FAFC',
  bgMuted:      '#F1F5F9',

  // Borders
  border:       '#E2E8F0',
  borderLight:  'rgba(226,232,240,0.4)',
}

export const radius = {
  btn:    12,
  card:   24,
  input:  12,
  pill:   999,
  sm:     8,
  md:     14,
  lg:     24,
  xl:     32,
}

export const shadows = {
  light: '0px 4px 12px rgba(0,0,0,0.06)',
  card:  '0px 10px 30px rgba(0,0,0,0.08)',
  blue:  '0px 4px 20px rgba(59,130,246,0.12)',
  elevated: '0 20px 40px -10px rgba(0,0,0,0.12)', // High elevation
}

// Helper: convert typography token to inline style object
export function typo(token, font = "'Inter', sans-serif", color) {
  const t = typography[token]
  return {
    fontFamily: font,
    fontSize:   t.fontSize,
    fontWeight: t.fontWeight,
    lineHeight: t.lineHeight,
    ...(t.letterSpacing ? { letterSpacing: t.letterSpacing } : {}),
    ...(color ? { color } : {}),
  }
}

// Helper: gradient text style
export function gradientText(direction = 'to right') {
  return {
    background: `linear-gradient(${direction}, var(--primary-start), var(--primary-end))`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  }
}
