/** The only motion values on the site. CSS mirrors them as --dur-fast, --dur-base, --dur-slow and --ease in globals.css. */
export const FAST = 0.15;
export const BASE = 0.28;
export const SLOW = 0.6;
export const EASE = [0.3, 0.7, 0.2, 1] as const;
export const SPRING = { type: "spring", stiffness: 260, damping: 28 } as const;

export const fast = { duration: FAST, ease: EASE };
export const base = { duration: BASE, ease: EASE };
export const slow = { duration: SLOW, ease: EASE };
