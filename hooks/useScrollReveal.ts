import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { scrollRevealConfig, prefersReducedMotion } from '@/config/motionConfig';

export interface UseScrollRevealOptions {
  threshold?: number;
  triggerOnce?: boolean;
  rootMargin?: string;
  delay?: number;
}

/**
 * Custom hook for viewport-triggered reveal animations
 * 
 * Returns whether the element is in view and a ref to attach to the element.
 * Automatically respects reduced motion preferences.
 * 
 * @example
 * const { ref, isInView } = useScrollReveal();
 * 
 * <motion.div
 *   ref={ref}
 *   initial={{ opacity: 0, y: 50 }}
 *   animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
 * >
 *   Content
 * </motion.div>
 */
export const useScrollReveal = (options: UseScrollRevealOptions = {}) => {
  const ref = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  
  const {
    threshold = scrollRevealConfig.threshold,
    triggerOnce = scrollRevealConfig.triggerOnce,
    rootMargin = scrollRevealConfig.rootMargin,
    delay = 0,
  } = options;

  const isInView = useInView(ref, {
    once: triggerOnce,
    margin: rootMargin,
    amount: threshold,
  });

  const reducedMotion = prefersReducedMotion();

  // Handle delayed animation trigger
  useEffect(() => {
    if (isInView && !hasAnimated && !reducedMotion) {
      if (delay > 0) {
        const timer = setTimeout(() => {
          setHasAnimated(true);
        }, delay);
        return () => clearTimeout(timer);
      } else {
        setHasAnimated(true);
      }
    }
  }, [isInView, hasAnimated, delay, reducedMotion]);

  // If reduced motion is preferred, always show content
  const shouldAnimate = reducedMotion ? true : (delay > 0 ? hasAnimated : isInView);

  return {
    ref,
    isInView: shouldAnimate,
    controls: {
      initial: reducedMotion ? false : 'hidden',
      animate: shouldAnimate ? 'visible' : 'hidden',
    },
  };
};

/**
 * Hook for staggered scroll reveals
 * Use this when you want to reveal multiple items with a stagger effect
 * 
 * @example
 * const { ref, getItemProps } = useStaggeredScrollReveal({ itemCount: 5 });
 * 
 * <div ref={ref}>
 *   {items.map((item, index) => (
 *     <motion.div key={item.id} {...getItemProps(index)}>
 *       {item.content}
 *     </motion.div>
 *   ))}
 * </div>
 */
export const useStaggeredScrollReveal = (options: UseScrollRevealOptions & { itemCount?: number } = {}) => {
  const { ref, isInView, controls } = useScrollReveal(options);
  const { itemCount = 0 } = options;

  const getItemProps = (index: number) => {
    const delay = prefersReducedMotion() ? 0 : index * 0.1;
    
    return {
      initial: controls.initial,
      animate: isInView ? 'visible' : 'hidden',
      transition: {
        delay,
      },
    };
  };

  return {
    ref,
    isInView,
    getItemProps,
  };
};
