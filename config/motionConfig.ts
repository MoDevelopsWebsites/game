import { Variants, Transition } from 'framer-motion';

/**
 * Central Motion Configuration
 * 
 * This file standardizes animation timings, easings, and variants across the application.
 * All motion interactions should reference these configurations for consistency.
 */

// Standard easing functions
export const easings = {
  easeInOut: [0.43, 0.13, 0.23, 0.96],
  easeOut: [0.19, 1.0, 0.22, 1.0],
  easeIn: [0.61, 1.0, 0.88, 1.0],
  spring: { type: 'spring' as const, stiffness: 100, damping: 15 },
  springBouncy: { type: 'spring' as const, stiffness: 300, damping: 20 },
  springSmooth: { type: 'spring' as const, stiffness: 80, damping: 20 },
} as const;

// Standard durations (in seconds)
export const durations = {
  fast: 0.2,
  normal: 0.4,
  slow: 0.6,
  verySlow: 0.8,
} as const;

// Standard delays for staggered animations
export const staggerDelays = {
  short: 0.05,
  medium: 0.1,
  long: 0.15,
} as const;

// Fade variants
export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      duration: durations.normal,
      ease: easings.easeOut,
    },
  },
  exit: { 
    opacity: 0,
    transition: {
      duration: durations.fast,
      ease: easings.easeIn,
    },
  },
};

// Fade up variants (common for hero/section entrances)
export const fadeUpVariants: Variants = {
  hidden: { 
    opacity: 0,
    y: 40,
  },
  visible: { 
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.slow,
      ease: easings.easeOut,
    },
  },
  exit: { 
    opacity: 0,
    y: -20,
    transition: {
      duration: durations.fast,
      ease: easings.easeIn,
    },
  },
};

// Fade down variants
export const fadeDownVariants: Variants = {
  hidden: { 
    opacity: 0,
    y: -40,
  },
  visible: { 
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.slow,
      ease: easings.easeOut,
    },
  },
};

// Scale variants (for modal open/close, card interactions)
export const scaleVariants: Variants = {
  hidden: { 
    opacity: 0,
    scale: 0.9,
  },
  visible: { 
    opacity: 1,
    scale: 1,
    transition: {
      duration: durations.normal,
      ease: easings.easeOut,
    },
  },
  exit: { 
    opacity: 0,
    scale: 0.95,
    transition: {
      duration: durations.fast,
      ease: easings.easeIn,
    },
  },
};

// Slide variants (for sidebars, drawers)
export const slideVariants: Variants = {
  hidden: { 
    x: '-100%',
    opacity: 0,
  },
  visible: { 
    x: 0,
    opacity: 1,
    transition: {
      duration: durations.normal,
      ease: easings.easeOut,
    },
  },
  exit: { 
    x: '100%',
    opacity: 0,
    transition: {
      duration: durations.normal,
      ease: easings.easeIn,
    },
  },
};

// Modal backdrop variants
export const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      duration: durations.fast,
    },
  },
  exit: { 
    opacity: 0,
    transition: {
      duration: durations.fast,
    },
  },
};

// Modal content variants
export const modalVariants: Variants = {
  hidden: { 
    opacity: 0,
    scale: 0.95,
    y: 20,
  },
  visible: { 
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: durations.normal,
      ease: easings.easeOut,
    },
  },
  exit: { 
    opacity: 0,
    scale: 0.95,
    y: 20,
    transition: {
      duration: durations.fast,
      ease: easings.easeIn,
    },
  },
};

// Stagger container variants
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelays.medium,
      delayChildren: 0.1,
    },
  },
};

// Stagger item variants
export const staggerItemVariants: Variants = {
  hidden: { 
    opacity: 0,
    y: 20,
  },
  visible: { 
    opacity: 1,
    y: 0,
    transition: {
      duration: durations.normal,
      ease: easings.easeOut,
    },
  },
};

// Hover/tap interaction configs for buttons
export const buttonTapConfig = {
  scale: 0.95,
  transition: {
    duration: durations.fast,
    ease: easings.easeInOut,
  },
};

export const buttonHoverConfig = {
  scale: 1.05,
  transition: {
    duration: durations.fast,
    ease: easings.easeOut,
  },
};

// Hover/tap interaction configs for cards
export const cardHoverConfig = {
  y: -8,
  scale: 1.02,
  transition: {
    duration: durations.normal,
    ease: easings.easeOut,
  },
};

export const cardTapConfig = {
  scale: 0.98,
  transition: {
    duration: durations.fast,
    ease: easings.easeInOut,
  },
};

// Parallax scroll configurations
export const parallaxConfig = {
  slow: {
    speed: 0.5, // Moves at 50% of scroll speed
  },
  medium: {
    speed: 0.7, // Moves at 70% of scroll speed
  },
  fast: {
    speed: 0.9, // Moves at 90% of scroll speed
  },
} as const;

// Scroll reveal configurations
export const scrollRevealConfig = {
  threshold: 0.1, // Trigger when 10% of element is visible
  triggerOnce: true, // Only animate once
  rootMargin: '0px 0px -100px 0px', // Trigger 100px before element enters viewport
} as const;

// Transition presets
export const transitions = {
  default: {
    duration: durations.normal,
    ease: easings.easeOut,
  } as Transition,
  fast: {
    duration: durations.fast,
    ease: easings.easeOut,
  } as Transition,
  slow: {
    duration: durations.slow,
    ease: easings.easeOut,
  } as Transition,
  spring: easings.spring as Transition,
  springBouncy: easings.springBouncy as Transition,
  springSmooth: easings.springSmooth as Transition,
} as const;

/**
 * Utility function to check if user prefers reduced motion
 * Use this to conditionally disable animations
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Utility function to get safe animation props
 * Returns minimal/no animation if user prefers reduced motion
 */
export const getSafeAnimationProps = <T extends Record<string, any>>(
  animationProps: T,
  reducedMotionProps?: Partial<T>
): T | Partial<T> => {
  if (prefersReducedMotion()) {
    return reducedMotionProps || { initial: false, animate: false, exit: false } as Partial<T>;
  }
  return animationProps;
};
