import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import { colors, radii, shadows } from './tokens';

declare module '@mui/material/styles' {
  interface Palette {
    accent: {
      purple: string;
      purpleSoft: string;
      orange: string;
      peach: string;
      yellow: string;
      yellowSoft: string;
      pink: string;
      pinkSoft: string;
      sky: string;
      skySoft: string;
      mint: string;
      inkSoft: string;
      muted: string;
    };
  }
  interface PaletteOptions {
    accent?: Palette['accent'];
  }
}

let theme = createTheme({
  direction: 'rtl',
  palette: {
    mode: 'light',
    primary: { main: colors.ink, contrastText: colors.surface },
    secondary: { main: colors.purple, contrastText: colors.surface },
    success: { main: colors.success },
    error: { main: colors.error },
    background: { default: colors.paper, paper: colors.surface },
    text: { primary: colors.ink, secondary: colors.inkSoft },
    divider: colors.divider,
    accent: {
      purple: colors.purple,
      purpleSoft: colors.purpleSoft,
      orange: colors.orange,
      peach: colors.peach,
      yellow: colors.yellow,
      yellowSoft: colors.yellowSoft,
      pink: colors.pink,
      pinkSoft: colors.pinkSoft,
      sky: colors.sky,
      skySoft: colors.skySoft,
      mint: colors.mint,
      inkSoft: colors.inkSoft,
      muted: colors.muted,
    },
  },
  typography: {
    fontFamily: 'Almarai, Arial, sans-serif',
    h1: { fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.04em' },
    h2: { fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.03em' },
    h3: { fontWeight: 800, lineHeight: 1.25 },
    h4: { fontWeight: 800, lineHeight: 1.3 },
    h5: { fontWeight: 800 },
    h6: { fontWeight: 800 },
    body1: { lineHeight: 1.9 },
    body2: { lineHeight: 1.8 },
    button: { fontWeight: 800, textTransform: 'none' },
  },
  shape: { borderRadius: radii.medium },
  shadows: [
    'none', shadows.soft, shadows.soft, shadows.soft, shadows.soft,
    shadows.soft, shadows.soft, shadows.soft, shadows.soft, shadows.soft,
    shadows.soft, shadows.soft, shadows.soft, shadows.soft, shadows.soft,
    shadows.soft, shadows.soft, shadows.soft, shadows.soft, shadows.soft,
    shadows.soft, shadows.soft, shadows.soft, shadows.soft, shadows.soft,
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: { overflowX: 'hidden' },
        '*:focus-visible': { outline: `3px solid ${colors.orange}`, outlineOffset: 3 },
        '@media print': {
          '@page': { size: 'A4', margin: '12mm' },
          body: { background: colors.surface },
          '.no-print': { display: 'none !important' },
          '.print-root': { padding: '0 !important' },
          '.print-page': {
            boxShadow: 'none !important',
            border: 'none !important',
            minHeight: 'auto !important',
            padding: '6mm !important',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: radii.pill,
          minHeight: 48,
          paddingInline: 24,
          boxShadow: 'none',
        },
        contained: { '&:hover': { boxShadow: 'none' } },
      },
    },
    MuiCard: { styleOverrides: { root: { borderRadius: radii.large } } },
    MuiTextField: { defaultProps: { fullWidth: true } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: radii.small,
          backgroundColor: colors.surface,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: colors.inkSoft },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: colors.ink },
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          border: `2px solid ${colors.ink}`,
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

theme = responsiveFontSizes(theme, { factor: 2.4 });
export default theme;
