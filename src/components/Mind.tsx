import { Box, Card, Container, ThemeProvider, Typography, useTheme, type BoxProps, type CardProps } from '@mui/material';
import { useId, type PropsWithChildren } from 'react';
import { mindThemes } from '../theme/theme';
import type { MindMood } from '../theme/moods';

/** Nested mood changes both MUI roles and scoped CSS variables, without changing geometry. */
export function MoodScope({ mood, children }: PropsWithChildren<{ mood: MindMood }>) {
  const theme = mindThemes[mood];
  return <ThemeProvider theme={theme}><Box data-mood={mood} sx={{ ...Object.fromEntries(Object.entries(theme.mind).map(([key, value]) => [`--mind-${key}`, value])), bgcolor: 'background.default', color: 'text.primary', backgroundImage: theme.mind.texture }}>{children}</Box></ThemeProvider>;
}
export function MindSection({ children, sx, ...props }: BoxProps) {
  return <Box component="section" {...props} sx={[{ py: { xs: 5, md: 9 } }, ...(Array.isArray(sx) ? sx : [sx])]}><Container>{children}</Container></Box>;
}
export function MindCard({ sx, ...props }: CardProps) {
  return <Card elevation={0} {...props} sx={[{ height: '100%', p: { xs: 2.5, md: 3 }, display: 'flex', flexDirection: 'column' }, ...(Array.isArray(sx) ? sx : [sx])]} />;
}
export function MindLabel({ children }: PropsWithChildren) {
  return <Typography component="p" sx={{ color: 'primary.main', fontSize: '.72rem', letterSpacing: '.12em', fontWeight: 800, mb: 1.5 }}>{children}</Typography>;
}
export function CollectionArt({ kind = 'cards' }: { kind?: 'cards' | 'bowling' | 'cafe' | 'chess' | 'blocks' | 'map' }) {
  const theme = useTheme();
  const sketchId = useId().replace(/:/g, '');
  const hatchId = `mind-hatch-${sketchId}`;
  const drawingId = `mind-drawing-${sketchId}`;
  return <Box component="svg" viewBox="0 0 280 180" aria-hidden="true" sx={{ width: '100%', height: '100%', display: 'block', color: 'var(--mind-borderStrong)' }}>
    <defs><pattern id={hatchId} width="6" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(34)"><path d="M1 0v6M4 1v7" stroke="currentColor" strokeWidth=".65" opacity=".65" /></pattern></defs>
    <g id={drawingId} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {kind === 'bowling' ? <><path d="M158 34c-13 0-14 15-8 25 5 10-12 27-13 48-2 21 8 32 22 32s25-11 23-32c-1-21-18-38-13-48 6-10 3-25-11-25Z" /><path d="M148 66h24m-26 8h28" /><circle cx="109" cy="123" r="29" /><circle cx="103" cy="113" r="2" /><circle cx="114" cy="111" r="2" /><circle cx="110" cy="122" r="2" /><path d="m199 95 12-9m-14 25h17" /></>
        : kind === 'cafe' ? <><path d="M85 75h91v31c0 27-17 39-45 39S85 132 85 106Zm91 5h12c31 0 29 36-12 34M70 153h121M111 59c-15-15 15-19 0-34m28 34c-15-15 15-19 0-34" /></>
        : kind === 'blocks' ? <>{[0, 1, 2, 3].map(row => <g key={row} transform={`translate(${row % 2 ? 8 : 0} ${row * 27})`}><path d="M91 32h88v24H91Zm29 0v24m30-24v24" /></g>)}</>
        : kind === 'chess' ? <><path d="m116 47 25-15 30 25-16 19v31l14 26h-66l15-26V84l-15 5-10-10 23-32Zm9 18h2m-28 77h76" /></>
        : kind === 'map' ? <><path d="m66 50 49-14 51 15 47-13v103l-47 13-51-15-49 14Zm49-14v103m51-88v103" /><path strokeDasharray="3 7" d="m83 109 35-43 29 52 47-46" /><circle cx="194" cy="72" r="5" /></>
        : <><rect x="77" y="38" width="74" height="112" rx="5" transform="rotate(-12 114 94)" fill={theme.mind.surface} /><rect x="125" y="27" width="74" height="112" rx="5" transform="rotate(9 162 83)" fill={theme.mind.surface} /><path d="m162 57 16 24-16 24-16-24Z" /><path d="m138 42 3 5m43 72 3 5M84 56l4-1m22 75 4-1" /></>}
      <path d="M56 164h170" strokeWidth="1" strokeDasharray="2 5" />
    </g>
    <use href={`#${drawingId}`} transform="translate(.65 -.45)" opacity=".22" />
    <g fill={`url(#${hatchId})`} stroke="none" opacity=".8">
      {kind === 'cafe' ? <path d="M87 78h15v29c0 19 10 29 25 35-26-1-40-14-40-36ZM73 154h116v5H73Z" />
        : kind === 'bowling' ? <><path d="M109 96c-31 9-32 42-4 54-37-3-40-47 4-54Z" /><path d="m142 112 34-5c3 20-4 29-16 30-12 0-17-8-18-25Z" /></>
        : kind === 'blocks' ? <path d="M92 45h85v9H92Zm8 27h85v9h-85Zm-8 27h85v9H92Zm8 27h85v9h-85Z" />
        : kind === 'chess' ? <path d="m119 50 5-3-13 30-8 5-7-5Zm1 43h9l-6 16-9 21h-9l15-23Zm-20 51h76v5h-76Z" />
        : kind === 'map' ? <path d="m69 55 10-3v94l-10 3Zm49-14 8 2v94l-8-2Zm51 16 8-2v92l-8 2Z" />
        : <><path d="m88 135 62-13 3 15-61 13Z" /><path d="m123 112 69 11-2 15-70-11Z" /></>}
    </g>
  </Box>;
}
