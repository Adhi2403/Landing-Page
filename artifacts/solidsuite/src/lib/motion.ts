import type { Transition, Variants } from "framer-motion";

export const premiumEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 80, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.9, ease: premiumEase },
  },
};

export const staggerContainer = (stagger = 0.15, delay = 0): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

export const fadeUp = (distance = 20, duration = 0.7): Variants => ({
  hidden: { opacity: 0, y: Math.max(distance, 80), scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: Math.max(duration, 0.85), ease: premiumEase },
  },
});

/** Card grid items: small entrance + stagger via staggerCards parent */
export const cardReveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: premiumEase },
  },
};

export const staggerCards = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

/** Prefer Tailwind shadow classes on the element; motion handles lift only */
export const cardHoverLift = {
  rest: { y: 0, scale: 1 },
  hover: {
    y: -6,
    scale: 1.02,
    transition: { duration: 0.3, ease: premiumEase } as Transition,
  },
};

export const hoverLift = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: "0 6px 20px rgba(2, 6, 23, 0.06)",
  },
  hover: {
    y: -6,
    scale: 1.02,
    boxShadow: "0 20px 40px rgba(2, 6, 23, 0.14)",
    transition: { duration: 0.3, ease: premiumEase } as Transition,
  },
};
