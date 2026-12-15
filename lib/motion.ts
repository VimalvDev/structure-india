/** Shared easing for every entrance: quick start, soft landing. Mirrors --ease-out-soft in globals.css. */
export const EASE = [0.16, 1, 0.3, 1] as const;

/** Viewport trigger used by scroll-in animations: play once, a little before the block is fully on screen. */
export const IN_VIEW = { once: true, margin: "0px 0px -12% 0px" } as const;
