import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import { sketchPaperSx } from './paper';
import { fonts, paper, radius } from './tokens';
import { moodTokens, type MindMood } from './moods';
declare module '@mui/material/styles' {
  interface Palette {
    accent: { purple: string; purpleSoft: string; orange: string; peach: string; yellow: string; yellowSoft: string; pink: string; pinkSoft: string; sky: string; skySoft: string; mint: string; inkSoft: string; muted: string };
  }
  interface PaletteOptions { accent?: Palette['accent'] }
  interface Theme { mind: typeof moodTokens[MindMood] }
  interface ThemeOptions { mind?: typeof moodTokens[MindMood] }
}
export function createMindTheme(mood: MindMood) {
  const m = moodTokens[mood];
  const soft = m.elevated;
  return responsiveFontSizes(createTheme({
    mind: m, direction: 'rtl',
    palette: {
      mode: mood === 'bowling' ? 'dark' : 'light',
      primary: { main: m.accent, contrastText: m.onAccent }, secondary: { main: m.secondary, contrastText: m.onAccent },
      success: { main: mood === 'bowling' ? '#86DDC1' : '#21634E' }, error: { main: mood === 'bowling' ? '#FF9CAC' : '#AF3145' },
      background: { default: m.canvas, paper: m.surface }, text: { primary: m.ink, secondary: m.muted }, divider: m.border,
      accent: { purple: m.accent, purpleSoft: soft, orange: m.secondary, peach: soft, yellow: m.secondary, yellowSoft: soft, pink: m.secondary, pinkSoft: soft, sky: m.accent, skySoft: soft, mint: soft, inkSoft: m.muted, muted: m.muted },
    },
    typography: {
      fontFamily: fonts.body,
      h1: { fontFamily: fonts.display, fontWeight: 800, fontSize: '5.5rem', lineHeight: 1.16 },
      h2: { fontFamily: fonts.display, fontWeight: 800, fontSize: '3.3rem', lineHeight: 1.25 },
      h3: { fontFamily: fonts.display, fontWeight: 800, fontSize: '2.4rem', lineHeight: 1.3 },
      h4: { fontFamily: fonts.display, fontWeight: 800 }, h5: { fontFamily: fonts.display, fontWeight: 800 }, h6: { fontFamily: fonts.display, fontWeight: 800 },
      body1: { lineHeight: 1.95 }, body2: { lineHeight: 1.85 }, button: { fontWeight: 700, textTransform: 'none' },
    },
    shape: { borderRadius: radius.md },
    components: {
      MuiCssBaseline: { styleOverrides: {
        ':root': Object.fromEntries(Object.entries(m).map(([key, value]) => [`--mind-${key}`, value])),
        html: { scrollBehavior: 'smooth', scrollPaddingTop: 100 },
        body: { backgroundColor: m.canvas, color: m.ink, backgroundImage: m.texture, overflowWrap: 'break-word', transition: 'background-color 180ms ease, color 180ms ease' },
        '*': { boxSizing: 'border-box' }, '*:focus-visible': { outline: `3px solid ${m.accent}`, outlineOffset: 4 },
        '::selection': { background: m.accent, color: m.onAccent },
        '@media (prefers-reduced-motion: reduce)': { '*, *::before, *::after': { animation: 'none !important', transition: 'none !important', scrollBehavior: 'auto !important' }, html: { scrollBehavior: 'auto' } },
        '@media print': {
          '@page': { size: 'A4', margin: '12mm' }, body: { background: '#fff !important', color: '#20251F !important' },
          '.no-print': { display: 'none !important' }, '.print-root': { padding: '0 !important' },
          '.print-page': { border: 'none !important', boxShadow: 'none !important', minHeight: 'auto !important', padding: '6mm !important' },
          '.print-page, .print-page *': { color: '#20251F !important', background: 'transparent !important', boxShadow: 'none !important' },
        },
      } },
      MuiContainer: { defaultProps: { maxWidth: 'lg' } },
      MuiButton: { styleOverrides: {
        root: { borderRadius: paper.corners, minHeight: 46, paddingInline: 22, transition: 'transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease' },
        contained: { boxShadow: `-2px 2px 0 ${m.borderStrong}`, border: `1.5px solid ${m.borderStrong}`, '&:hover': { boxShadow: `-3px 3px 0 ${m.borderStrong}`, transform: 'translateY(-2px)' }, '&:active': { transform: 'translateY(0)' } },
        outlined: { borderWidth: 1.5, borderColor: m.borderStrong, color: m.ink, '&:hover': { borderWidth: 1.5, borderColor: m.borderStrong, backgroundColor: m.elevated } },
      } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: m.texture }, rounded: { borderRadius: paper.corners } } },
      MuiCard: { styleOverrides: { root: { ...sketchPaperSx, backgroundColor: m.surface, backgroundImage: m.texture, border: `2px solid ${m.borderStrong}`, boxShadow: m.shadow, borderRadius: paper.corners, transition: 'transform 180ms ease, box-shadow 180ms ease', '@media (hover: hover)': { '&:hover': { transform: 'translateY(-3px)', boxShadow: m.glow } } } } },
      MuiDialog: { styleOverrides: { paper: { ...sketchPaperSx, border: paper.outline, boxShadow: m.shadow } } },
      MuiChip: { styleOverrides: { root: { borderRadius: 2, fontWeight: 700, minHeight: 34, height: 'auto', paddingBlock: 3, background: m.elevated, color: m.ink, border: `1px solid ${m.borderStrong}` }, colorPrimary: { background: m.accent, color: m.onAccent, borderColor: m.borderStrong }, clickable: { '&:hover': { borderColor: m.accent } } } },
      MuiIconButton: { styleOverrides: { root: { borderRadius: 5, minWidth: 44, minHeight: 44 } } },
      MuiTextField: { defaultProps: { fullWidth: true } },
      MuiOutlinedInput: { styleOverrides: { root: { backgroundColor: m.surface, backgroundImage: m.texture, borderRadius: 2, '& .MuiOutlinedInput-notchedOutline': { borderColor: m.borderStrong, borderWidth: 1.5 } } } },
      MuiAccordion: { styleOverrides: { root: { border: `1.5px solid ${m.borderStrong}`, boxShadow: `-2px 2px 0 ${m.borderStrong}`, background: m.surface, marginBottom: 12, '&::before': { display: 'none' } } } },
      MuiAlert: { styleOverrides: { root: { border: `1px solid ${m.border}`, borderRadius: 5 } } },
      MuiTableCell: { styleOverrides: { root: { borderColor: m.border } } },
    },
  }), { factor: 2.4 });
}
export const mindThemes = { cafe: createMindTheme('cafe'), boardgames: createMindTheme('boardgames'), bowling: createMindTheme('bowling') };
export default mindThemes.cafe;
