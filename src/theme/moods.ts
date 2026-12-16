export type MindMood = 'cafe' | 'boardgames' | 'bowling';
const texture = 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 180 180\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.72\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Cpath fill=\'%2387785c\' opacity=\'.065\' filter=\'url(%23n)\' d=\'M0 0h180v180H0z\'/%3E%3C/svg%3E")';
export const moodTokens = {
  cafe: { canvas: '#F4EFE3', surface: '#FCF9F0', elevated: '#E9E4D5', ink: '#263A30', muted: '#566155', border: '#26241F55', borderStrong: '#26241F', accent: '#315C46', secondary: '#805225', onAccent: '#FFFBEF', shadow: '-4px 4px 0 -1px #E9E4D5, -4px 4px 0 0 #26241F, 0 8px 14px #26241F0A', glow: '-6px 6px 0 -1px #E9E4D5, -6px 6px 0 0 #26241F, 0 10px 16px #26241F0D', texture },
  boardgames: { canvas: '#F1EBDC', surface: '#FCF8EC', elevated: '#EAE2CF', ink: '#31362B', muted: '#62604F', border: '#26241F55', borderStrong: '#26241F', accent: '#526035', secondary: '#8C452F', onAccent: '#FFFCF1', shadow: '-4px 4px 0 -1px #EAE2CF, -4px 4px 0 0 #26241F, 0 8px 14px #26241F0A', glow: '-6px 6px 0 -1px #EAE2CF, -6px 6px 0 0 #26241F, 0 10px 16px #26241F0D', texture },
  bowling: { canvas: '#171923', surface: '#20232F', elevated: '#2B2E3D', ink: '#F3F0E5', muted: '#BEBCCC', border: '#55586F', borderStrong: '#85879F', accent: '#C6B3FF', secondary: '#8CE0D8', onAccent: '#1C1930', shadow: '-3px 4px 0 #0D0F17', glow: '-3px 4px 0 #0D0F17, 0 0 18px #C6B3FF24', texture },
} as const;
/** Existing panels resolve these roles from the closest MoodScope. */
export const ink = {
  bg: 'var(--mind-canvas)', surface: 'var(--mind-surface)', surfaceRaised: 'var(--mind-elevated)',
  line: 'var(--mind-border)', neon: 'var(--mind-accent)', neonDeep: 'var(--mind-elevated)',
  neonTint: 'var(--mind-elevated)', pink: 'var(--mind-secondary)', text: 'var(--mind-ink)',
  textMuted: 'var(--mind-muted)', glow: 'var(--mind-glow)', textGlow: 'none', cardShadow: 'var(--mind-shadow)',
} as const;
