export const colors = {
  ink: '#18133F',
  inkSoft: '#3F3967',
  paper: '#FFFBF2',
  surface: '#FFFFFF',
  green: '#1E6A54',
  greenDark: '#134737',
  mint: '#D8F2E7',
  purple: '#7650FF',
  purpleSoft: '#E7DFFF',
  orange: '#FF8B45',
  peach: '#FFE0CC',
  yellow: '#FFD448',
  yellowSoft: '#FFF0B5',
  pink: '#FF5A96',
  pinkSoft: '#FFDDEA',
  sky: '#27BDEA',
  skySoft: '#D9F3FB',
  success: '#24B87A',
  error: '#C6344D',
  divider: '#DED9CF',
  muted: '#6F6A78',
  black: '#101010',
} as const;

/** One corner scale for the whole site: lg for cards, panels and photo frames; md/sm for inner tiles and inputs; pill for buttons and chips. */
export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  pill: 999,
} as const;

/** The same scale as CSS lengths, for sx props (a bare number there is multiplied by theme.shape.borderRadius). */
export const radiusPx = {
  sm: `${radius.sm}px`,
  md: `${radius.md}px`,
  lg: `${radius.lg}px`,
  pill: `${radius.pill}px`,
} as const;

export const shadows = {
  card: `0 8px 0 ${colors.ink}`,
  soft: '0 18px 50px rgba(24, 19, 63, 0.12)',
  // Flyer-style solid offset shadows (RTL: the shadow falls to the left).
  pop: `-6px 6px 0 ${colors.ink}`,
  popSmall: `-3px 3px 0 ${colors.ink}`,
  popLarge: `-10px 10px 0 ${colors.ink}`,
} as const;

export const borders = {
  thin: `2px solid ${colors.ink}`,
  thick: `3px solid ${colors.ink}`,
} as const;

export const fonts = {
  display: '"Baloo Bhaijaan 2", Almarai, Arial, sans-serif',
  body: 'Almarai, Arial, sans-serif',
} as const;

// Dotted "paper" texture for light sections.
export const patterns = {
  dots: `radial-gradient(${colors.ink}22 1.4px, transparent 1.7px) 0 0 / 22px 22px`,
} as const;

export const spacing = {
  sectionMobile: 8,
  sectionDesktop: 14,
  card: 3,
} as const;

// "Night" palette for the school-administration pages (/school/*):
// dark venue mood with mint-green neon, per the A-night-schools reference.
export const night = {
  bg: '#0C0E10',
  surface: '#14181A',
  surfaceRaised: '#1A2023',
  line: '#262E31',
  neon: '#3CF0A6',
  neonDeep: '#0F3B2C',
  neonTint: 'rgba(60, 240, 166, 0.10)',
  pink: '#FF4F9A',
  text: '#F1F4F2',
  textMuted: '#9BA6A2',
  glow: '0 0 28px rgba(60, 240, 166, 0.45)',
  textGlow: '0 0 24px rgba(60, 240, 166, 0.55)',
  cardShadow: '0 18px 40px rgba(0, 0, 0, 0.35)',
} as const;

// Pastel accents for the student pages: the night frame, softened for kids.
/** The Mind brand (Instagram + menu): moody dark, sage-cream type, forest green, warm gold. */
export const brand = {
  sage: '#D3E4D6',
  sageTint: 'rgba(211, 228, 214, 0.10)',
  forest: '#3E6B4F',
  forestDeep: '#1E3A2A',
  gold: '#E2B65E',
  cream: '#EDE4D6',
  glow: '0 0 22px rgba(211, 228, 214, 0.28)',
  glowStrong: '0 0 34px rgba(211, 228, 214, 0.5)',
  haze: '#4A3A1440',
} as const;

export const pastel = {
  lilac: '#C9B8FF',
  lilacTint: 'rgba(201, 184, 255, 0.12)',
  lilacDeep: '#3B3360',
  mint: '#A8F0D1',
  pink: '#FFB3D1',
  yellow: '#FFE58F',
  sky: '#A9DEFF',
  peach: '#FFCBA8',
  glow: '0 0 26px rgba(201, 184, 255, 0.45)',
  glowStrong: '0 0 36px rgba(201, 184, 255, 0.65)',
} as const;
