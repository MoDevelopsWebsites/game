import { motion } from 'framer-motion';
import { useElementParallax } from '@/hooks/useParallax';

export interface ParallaxSectionProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

export const ParallaxSection = ({ 
  children, 
  speed = 0.5,
  className = '',
}: ParallaxSectionProps) => {
  const { ref, y, scale, opacity } = useElementParallax({ speed });

  return (
    <motion.div
      ref={ref as any}
      style={{ y, scale, opacity }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
