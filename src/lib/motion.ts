/**
 * Shared motion language for the GSAP parts (menu, magnetic buttons, cursor label, split sweep).
 * Entrances are CSS and use the same curve as --ease in index.css.
 */
export const EASE = "expo.out";
export const EASE_FOLLOW = "power3.out";

/** Media queries used with gsap.matchMedia(). */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  /** A mouse or trackpad: hover effects, cursor label and magnetic buttons. */
  finePointer: "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
  wide: "(min-width: 768px)",
} as const;

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
