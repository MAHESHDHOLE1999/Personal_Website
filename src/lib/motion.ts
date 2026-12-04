/**
 * Shared motion language. One easing curve for everything that enters (expo out, mirrored in CSS as --ease),
 * one for things that follow the pointer, and a small set of durations.
 */
export const EASE = "expo.out";
export const EASE_FOLLOW = "power3.out";
export const DUR = 0.9;
export const STAGGER = 0.07;

/** Media queries used with gsap.matchMedia(). */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  /** A mouse or trackpad: hover effects, cursor label and magnetic buttons. */
  finePointer: "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
  wide: "(min-width: 768px)",
} as const;

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
