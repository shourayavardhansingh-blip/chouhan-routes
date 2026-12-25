import { type Variants } from "framer-motion";

/**
 * Luxury Unhurried Motion Presets
 * Inspired by Aman and The Oberoi Group
 * Standard deceleration easing: [0.16, 1, 0.3, 1]
 */

export const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

export const fadeInVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: custom * 0.12,
      ease: LUXURY_EASE,
    },
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const heroVignetteVariants: Variants = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.2,
      ease: LUXURY_EASE,
    },
  },
};
