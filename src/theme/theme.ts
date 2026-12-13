import { createTheme, responsiveFontSizes, type Theme } from '@mui/material/styles';
import { borders, colors, fonts, patterns, radius, shadows } from './tokens';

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
    fontFamily: fonts.body,
    h1: { fontFamily: fonts.display, fontSize: '5.4rem', fontWeight: 800, lineHeight: 1.1, letterSpacing: 0 },
    h2: { fontFamily: fonts.display, fontSize: '3.375rem', fontWeight: 800, lineHeight: 1.15, letterSpacing: 0 },
    h3: { fontFamily: fonts.display, fontSize: '2.7rem', fontWeight: 800, lineHeight: 1.25 },
    h4: { fontFamily: fonts.display, fontWeight: 800, lineHeight: 1.3 },
    h5: { fontFamily: fonts.display, fontWeight: 700 },
    h6: { fontFamily: fonts.display, fontWeight: 700 },
    body1: { lineHeight: 1.9 },
    body2: { lineHeight: 1.8 },
    button: { fontFamily: fonts.display, fontWeight: 700, fontSize: '1rem', textTransform: 'none' },
  },
  shape: { borderRadius: radius.md },
  // 1 = soft (print-safe), 2-3 = small pop, 4-7 = pop, 8+ = large pop.
  shadows: [
    'none', shadows.soft, shadows.popSmall, shadows.popSmall,
    shadows.pop, shadows.pop, shadows.pop, shadows.pop,
    ...Array<string>(17).fill(shadows.popLarge),
  ] as unknown as Theme['shadows'],
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: { overflowX: 'hidden', background: `${patterns.dots}, ${colors.paper}` },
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
          borderRadius: radius.pill,
          minHeight: 50,
          paddingInline: 26,
          boxShadow: 'none',
          transition: 'transform .15s ease, box-shadow .15s ease, background-color .15s ease',
        },
        contained: {
          border: borders.thin,
          boxShadow: shadows.popSmall,
          '&:hover': { boxShadow: shadows.pop, transform: 'translate(2px, -2px)' },
          '&:active': { boxShadow: 'none', transform: 'translate(-2px, 2px)' },
        },
        outlined: {
          borderWidth: 2,
          borderColor: colors.ink,
          backgroundColor: colors.surface,
          '&:hover': { borderWidth: 2, borderColor: colors.ink, backgroundColor: colors.surface, transform: 'translate(2px, -2px)' },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: radius.pill, fontFamily: fonts.display, fontWeight: 700, border: borders.thin, height: 34, paddingInline: 4 },
        filled: { boxShadow: shadows.popSmall },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: radius.lg,
          transition: 'transform .2s ease, box-shadow .2s ease',
          '@media (hover: hover)': { '&:hover': { transform: 'translate(3px, -3px) rotate(-.4deg)', boxShadow: shadows.popLarge } },
        },
      },
    },
    MuiTextField: { defaultProps: { fullWidth: true } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: radius.md,
          backgroundColor: colors.surface,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: colors.inkSoft },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: colors.ink },
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          border: borders.thin,
          borderRadius: `${radius.lg}px !important`,
          boxShadow: shadows.popSmall,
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
