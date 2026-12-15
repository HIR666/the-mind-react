export type MindMood = 'cafe' | 'boardgames' | 'bowling';
const texture = 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 180 180\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'.72\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Cpath fill=\'%2387785c\' opacity=\'.045\' filter=\'url(%23n)\' d=\'M0 0h180v180H0z\'/%3E%3C/svg%3E")';
export const moodTokens = {
  cafe: { canvas: '#F4EFE3', surface: '#FCF9F0', elevated: '#E9E4D5', ink: '#263A30', muted: '#566155', border: '#B7B7A6', borderStrong: '#526154', accent: '#315C46', secondary: '#805225', onAccent: '#FFFBEF', shadow: '-3px 4px 0 #C7C7B5', glow: '-5px 6px 0 #B3BCA7', texture },
  boardgames: { canvas: '#F1EBDC', surface: '#FCF8EC', elevated: '#EAE2CF', ink: '#31362B', muted: '#62604F', border: '#BCB29C', borderStrong: '#6B6D52', accent: '#526035', secondary: '#8C452F', onAccent: '#FFFCF1', shadow: '-3px 4px 0 #C9BEA4', glow: '-5px 6px 0 #B6B591', texture },
  bowling: { canvas: '#171923', surface: '#20232F', elevated: '#2B2E3D', ink: '#F3F0E5', muted: '#BEBCCC', border: '#55586F', borderStrong: '#85879F', accent: '#C6B3FF', secondary: '#8CE0D8', onAccent: '#1C1930', shadow: '-3px 4px 0 #0D0F17', glow: '-3px 4px 0 #0D0F17, 0 0 18px #C6B3FF24', texture },
} as const;
/** Existing panels resolve these roles from the closest MoodScope. */
export const ink = {
  bg: 'var(--mind-canvas)', surface: 'var(--mind-surface)', surfaceRaised: 'var(--mind-elevated)',
  line: 'var(--mind-border)', neon: 'var(--mind-accent)', neonDeep: 'var(--mind-elevated)',
  neonTint: 'var(--mind-elevated)', pink: 'var(--mind-secondary)', text: 'var(--mind-ink)',
  textMuted: 'var(--mind-muted)', glow: 'var(--mind-glow)', textGlow: 'none', cardShadow: 'var(--mind-shadow)',
} as const;
