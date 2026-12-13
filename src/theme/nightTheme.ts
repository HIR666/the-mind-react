import { createTheme, responsiveFontSizes, type Theme } from '@mui/material/styles';
import { brand, colors, fonts, night, pastel, radius } from './tokens';

/**
 * Dark "night" theme for the school-administration pages.
 * The accent slots are remapped to dark tints / neon so shared components
 * that read `accent.*` still look right on the dark background.
 */
interface NightOptions {
  /** Main accent: buttons, active nav, highlights. */
  accent: string;
  /** Faint accent fill for chips / icon tiles. */
  tint: string;
  /** Dark accent for borders. */
  deep: string;
  glow: string;
  glowStrong: string;
  headingFont: string;
  /** Second soft glow in the page background. */
  haze?: string;
}

function buildNightTheme(o: NightOptions) {
  return responsiveFontSizes(createTheme({
  direction: 'rtl',
  palette: {
    mode: 'dark',
    primary: { main: o.accent, contrastText: night.bg },
    secondary: { main: night.pink, contrastText: night.text },
    success: { main: o.accent, contrastText: night.bg },
    error: { main: '#FF6B81' },
    info: { main: o.accent },
    background: { default: night.bg, paper: night.surface },
    text: { primary: night.text, secondary: night.textMuted },
    divider: night.line,
    accent: {
      purple: o.accent,
      purpleSoft: night.surfaceRaised,
      orange: o.accent,
      peach: night.surfaceRaised,
      yellow: o.accent,
      yellowSoft: night.surfaceRaised,
      pink: night.pink,
      pinkSoft: night.surfaceRaised,
      sky: o.accent,
      skySoft: night.surfaceRaised,
      mint: o.tint,
      inkSoft: night.line,
      muted: night.textMuted,
    },
  },
  typography: {
    fontFamily: fonts.body,
    h1: { fontFamily: o.headingFont, fontSize: '5.4rem', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.02em' },
    h2: { fontFamily: o.headingFont, fontSize: '3.375rem', fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.01em' },
    h3: { fontFamily: o.headingFont, fontSize: '2.7rem', fontWeight: 800, lineHeight: 1.25 },
    h4: { fontFamily: o.headingFont, fontWeight: 800, lineHeight: 1.3 },
    h5: { fontFamily: o.headingFont, fontWeight: 800 },
    h6: { fontFamily: o.headingFont, fontWeight: 800 },
    body1: { lineHeight: 1.9 },
    body2: { lineHeight: 1.8 },
    button: { fontFamily: fonts.body, fontWeight: 800, textTransform: 'none' },
  },
  shape: { borderRadius: radius.md },
  shadows: ['none', ...Array<string>(24).fill(night.cardShadow)] as unknown as Theme['shadows'],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: {
          overflowX: 'hidden',
          backgroundColor: night.bg,
          backgroundImage: `radial-gradient(900px 500px at 100% 0%, ${o.deep}55, transparent 70%), radial-gradient(700px 500px at 0% 60%, ${o.haze ?? '#3A0F2A33'}, transparent 70%)`,
          backgroundAttachment: 'fixed',
        },
        '*:focus-visible': { outline: `3px solid ${o.accent}`, outlineOffset: 3 },
        '@media print': {
          '@page': { size: 'A4', margin: '12mm' },
          body: { background: `${colors.surface} !important` },
          '.print-page, .print-page *': { color: `${colors.ink} !important`, background: 'transparent !important', boxShadow: 'none !important' },
          '.no-print': { display: 'none !important' },
          '.print-root': { padding: '0 !important' },
          '.print-page': { border: 'none !important', minHeight: 'auto !important', padding: '6mm !important' },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: radius.pill, minHeight: 50, paddingInline: 26, boxShadow: 'none', transition: 'box-shadow .2s ease, transform .2s ease' },
        contained: {
          boxShadow: o.glow,
          '&:hover': { boxShadow: o.glowStrong, transform: 'translateY(-1px)' },
        },
        outlined: {
          borderColor: night.line,
          color: night.text,
          backgroundColor: night.surface,
          '&:hover': { borderColor: o.accent, backgroundColor: night.surfaceRaised },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: radius.pill, fontWeight: 700, height: 36, paddingInline: 6, border: `1px solid ${night.line}`, backgroundColor: night.surfaceRaised, color: night.text },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: radius.lg, backgroundImage: 'none', backgroundColor: night.surface, border: `1px solid ${night.line}`, boxShadow: 'none' },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiTextField: { defaultProps: { fullWidth: true } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: radius.md,
          backgroundColor: night.bg,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: night.line },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: night.textMuted },
        },
      },
    },
    MuiAlert: {
      styleOverrides: { standardInfo: { backgroundColor: o.tint, color: night.text, border: `1px solid ${o.deep}` } },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          backgroundColor: night.surface,
          border: `1px solid ${night.line}`,
          borderRadius: `${radius.lg}px !important`,
          boxShadow: 'none',
          marginBottom: 12,
          overflow: 'hidden',
          '&::before': { display: 'none' },
        },
      },
    },
  },
}), { factor: 2.4 });
}

/** School-administration + home pages: mint neon. */
const nightTheme = buildNightTheme({ accent: night.neon, tint: night.neonTint, deep: night.neonDeep, glow: night.glow, glowStrong: '0 0 36px rgba(60, 240, 166, 0.65)', headingFont: fonts.body });

/** Student pages: same night frame, soft pastel accents and the playful heading font. */
export const kidsNightTheme = buildNightTheme({ accent: pastel.lilac, tint: pastel.lilacTint, deep: pastel.lilacDeep, glow: pastel.glow, glowStrong: pastel.glowStrong, headingFont: fonts.display });

/** Home page: The Mind brand look from Instagram and the menu (sage-cream, forest, gold). */
export const brandTheme = buildNightTheme({ accent: brand.sage, tint: brand.sageTint, deep: brand.forestDeep, glow: brand.glow, glowStrong: brand.glowStrong, headingFont: fonts.body, haze: brand.haze });

export default nightTheme;
