import { createTheme, responsiveFontSizes, type Theme } from '@mui/material/styles';
import { colors, fonts, night, radii } from './tokens';

/**
 * Dark "night" theme for the school-administration pages.
 * The accent slots are remapped to dark tints / neon so shared components
 * that read `accent.*` still look right on the dark background.
 */
let nightTheme = createTheme({
  direction: 'rtl',
  palette: {
    mode: 'dark',
    primary: { main: night.neon, contrastText: night.bg },
    secondary: { main: night.pink, contrastText: night.text },
    success: { main: night.neon, contrastText: night.bg },
    error: { main: '#FF6B81' },
    info: { main: night.neon },
    background: { default: night.bg, paper: night.surface },
    text: { primary: night.text, secondary: night.textMuted },
    divider: night.line,
    accent: {
      purple: night.neon,
      purpleSoft: night.surfaceRaised,
      orange: night.neon,
      peach: night.surfaceRaised,
      yellow: night.neon,
      yellowSoft: night.surfaceRaised,
      pink: night.pink,
      pinkSoft: night.surfaceRaised,
      sky: night.neon,
      skySoft: night.surfaceRaised,
      mint: night.neonTint,
      inkSoft: night.line,
      muted: night.textMuted,
    },
  },
  typography: {
    fontFamily: fonts.body,
    h1: { fontFamily: fonts.body, fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.02em' },
    h2: { fontFamily: fonts.body, fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.01em' },
    h3: { fontFamily: fonts.body, fontWeight: 800, lineHeight: 1.25 },
    h4: { fontFamily: fonts.body, fontWeight: 800, lineHeight: 1.3 },
    h5: { fontFamily: fonts.body, fontWeight: 800 },
    h6: { fontFamily: fonts.body, fontWeight: 800 },
    body1: { lineHeight: 1.9 },
    body2: { lineHeight: 1.8 },
    button: { fontFamily: fonts.body, fontWeight: 800, textTransform: 'none' },
  },
  shape: { borderRadius: radii.medium },
  shadows: ['none', ...Array<string>(24).fill(night.cardShadow)] as unknown as Theme['shadows'],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: {
          overflowX: 'hidden',
          backgroundColor: night.bg,
          backgroundImage: `radial-gradient(900px 500px at 100% 0%, ${night.neonDeep}55, transparent 70%), radial-gradient(700px 500px at 0% 60%, #3A0F2A33, transparent 70%)`,
          backgroundAttachment: 'fixed',
        },
        '*:focus-visible': { outline: `3px solid ${night.neon}`, outlineOffset: 3 },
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
        root: { borderRadius: radii.pill, minHeight: 50, paddingInline: 26, boxShadow: 'none', transition: 'box-shadow .2s ease, transform .2s ease' },
        contained: {
          boxShadow: night.glow,
          '&:hover': { boxShadow: '0 0 36px rgba(60, 240, 166, 0.65)', transform: 'translateY(-1px)' },
        },
        outlined: {
          borderColor: night.line,
          color: night.text,
          backgroundColor: night.surface,
          '&:hover': { borderColor: night.neon, backgroundColor: night.surfaceRaised },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 700, height: 36, paddingInline: 6, border: `1px solid ${night.line}`, backgroundColor: night.surfaceRaised, color: night.text },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: radii.medium, backgroundImage: 'none', backgroundColor: night.surface, border: `1px solid ${night.line}`, boxShadow: 'none' },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiTextField: { defaultProps: { fullWidth: true } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: radii.small,
          backgroundColor: night.bg,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: night.line },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: night.textMuted },
        },
      },
    },
    MuiAlert: {
      styleOverrides: { standardInfo: { backgroundColor: night.neonTint, color: night.text, border: `1px solid ${night.neonDeep}` } },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          backgroundColor: night.surface,
          border: `1px solid ${night.line}`,
          borderRadius: `${radii.medium}px !important`,
          boxShadow: 'none',
          marginBottom: 12,
          overflow: 'hidden',
          '&::before': { display: 'none' },
        },
      },
    },
  },
});

nightTheme = responsiveFontSizes(nightTheme, { factor: 2.4 });
export default nightTheme;
