import { motion, AnimatePresence } from 'framer-motion';
import { 
  staggerItemVariants,
  getSafeAnimationProps,
  durations,
  easings,
} from '@/config/motionConfig';

export interface AnimatedListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor: (item: T, index: number) => string | number;
}

export function AnimatedList<T>({ 
  items, 
  renderItem, 
  keyExtractor 
}: AnimatedListProps<T>) {
  return (
    <AnimatePresence mode="popLayout">
      {items.map((item, index) => (
        <motion.div
          key={keyExtractor(item, index)}
          {...getSafeAnimationProps({
            variants: staggerItemVariants,
            initial: 'hidden',
            animate: 'visible',
            exit: {
              opacity: 0,
              x: -20,
              transition: {
                duration: durations.fast,
                ease: easings.easeIn,
              },
            },
            layout: true,
          })}
        >
          {renderItem(item, index)}
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
