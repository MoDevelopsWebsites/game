import { motion } from 'framer-motion';
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  getSafeAnimationProps,
} from '@/config/motionConfig';

export const Hero = () => {
  return (
    <motion.section
      className="hero"
      {...getSafeAnimationProps({
        initial: 'hidden',
        animate: 'visible',
        variants: staggerContainerVariants,
      })}
    >
      <motion.h1
        variants={staggerItemVariants}
      >
        Welcome to Our Platform
      </motion.h1>
      
      <motion.p
        variants={staggerItemVariants}
      >
        Experience smooth and elegant animations powered by Framer Motion
      </motion.p>
      
      <motion.div
        className="hero-actions"
        variants={staggerItemVariants}
      >
        <button>Get Started</button>
        <button>Learn More</button>
      </motion.div>
    </motion.section>
  );
};
