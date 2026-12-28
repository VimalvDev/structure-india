/** Shared easing for every entrance: crisp deceleration, no bounce. Mirrors --ease-out-soft in globals.css. */
export const EASE = [0.16, 1, 0.3, 1] as const;

/** First-visit loader only: its count and its lift. */
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

/** Scroll-in reveal. Travel is --rise in globals.css: 8px on phones, 12px from 640px. */
export const RISE = "var(--rise)";
export const REVEAL = { duration: 0.45, ease: EASE } as const;
export const IN_VIEW = { once: true, amount: 0.15 } as const;
