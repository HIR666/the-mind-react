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

export const radii = {
  small: 12,
  medium: 20,
  large: 30,
  pill: 999,
} as const;

export const shadows = {
  card: `0 8px 0 ${colors.ink}`,
  soft: '0 18px 50px rgba(24, 19, 63, 0.12)',
} as const;

export const spacing = {
  sectionMobile: 8,
  sectionDesktop: 14,
  card: 3,
} as const;
