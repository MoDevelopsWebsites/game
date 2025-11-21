import { useEffect, useState, useRef } from 'react';
import { useScroll, useTransform, MotionValue } from 'framer-motion';
import { parallaxConfig, prefersReducedMotion } from '@/config/motionConfig';

export interface UseParallaxOptions {
  speed?: number;
  direction?: 'vertical' | 'horizontal';
  offset?: number;
}

/**
 * Custom hook for parallax scroll effects
 * 
 * Returns a MotionValue that can be used for parallax transformations.
 * Automatically respects reduced motion preferences.
 * 
 * @example
 * const y = useParallax({ speed: 0.5 });
 * 
 * <motion.div style={{ y }}>
 *   Content with parallax effect
 * </motion.div>
 */
export const useParallax = (options: UseParallaxOptions = {}): MotionValue<number> => {
  const {
    speed = parallaxConfig.medium.speed,
    direction = 'vertical',
    offset = 0,
  } = options;

  const ref = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const reducedMotion = prefersReducedMotion();

  // Calculate parallax transformation
  const transform = useTransform(
    scrollY,
    [0, 1000],
    reducedMotion ? [0, 0] : [offset, offset + (1000 * (1 - speed))]
  );

  return transform;
};

/**
 * Custom hook for element-based parallax effects
 * 
 * This hook tracks the element's position and creates a parallax effect
 * based on the element's scroll position relative to the viewport.
 * 
 * @example
 * const { ref, y } = useElementParallax({ speed: 0.5 });
 * 
 * <motion.div ref={ref} style={{ y }}>
 *   Content with element-based parallax
 * </motion.div>
 */
export const useElementParallax = (options: UseParallaxOptions = {}) => {
  const {
    speed = parallaxConfig.medium.speed,
    offset = 0,
  } = options;

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const reducedMotion = prefersReducedMotion();

  // Transform based on element's scroll progress
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [offset - 100, offset + 100 * (1 - speed)]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reducedMotion ? [1, 1, 1] : [0.95, 1, 0.95]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    reducedMotion ? [1, 1, 1, 1] : [0.6, 1, 1, 0.6]
  );

  return {
    ref,
    y,
    scale,
    opacity,
  };
};

/**
 * Hook for smooth scroll-based value transformations
 * Useful for custom scroll-triggered animations
 * 
 * @example
 * const progress = useScrollProgress();
 * const opacity = useTransform(progress, [0, 1], [0, 1]);
 */
export const useScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const reducedMotion = prefersReducedMotion();
  
  return reducedMotion ? useTransform(scrollYProgress, [0, 1], [1, 1]) : scrollYProgress;
};
