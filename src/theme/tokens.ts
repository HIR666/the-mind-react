/** Shared geometry and typography. Color roles live in moods.ts. */
export const radius = { sm: 4, md: 5, lg: 8, pill: 5 } as const;
export const radiusPx = { sm: '4px', md: '5px', lg: '8px', pill: '5px' } as const;
export const fonts = { display: '"Baloo Bhaijaan 2", Almarai, Arial, sans-serif', body: 'Almarai, Arial, sans-serif' } as const;
export const spacing = { sectionMobile: 5, sectionDesktop: 9, card: 3 } as const;
/** Compatibility aliases for exported artwork helpers; scoped to the current mood. */
export const colors = {
  ink: 'var(--mind-ink)', inkSoft: 'var(--mind-muted)', paper: 'var(--mind-canvas)',
  surface: 'var(--mind-surface)', green: 'var(--mind-accent)', pink: 'var(--mind-secondary)',
  purple: 'var(--mind-accent)', yellow: 'var(--mind-secondary)', orange: 'var(--mind-secondary)',
} as const;
export const borders = { thin: '1.5px solid var(--mind-borderStrong)', thick: '2px solid var(--mind-borderStrong)' } as const;

/** Printed stock: compact corners and a firm edge shared by cards, sheets and controls. */
export const paper = { corners: '3px 5px 3px 6px / 5px 3px 6px 3px', outline: '2px solid var(--mind-borderStrong)' } as const;
