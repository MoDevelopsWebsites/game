import { motion } from 'framer-motion';
import {
  cardHoverConfig,
  cardTapConfig,
  getSafeAnimationProps,
  prefersReducedMotion,
} from '@/config/motionConfig';

export interface CardProps {
  title: string;
  description: string;
  onClick?: () => void;
}

export const Card = ({ title, description, onClick }: CardProps) => {
  const reducedMotion = prefersReducedMotion();

  return (
    <motion.div
      className="card"
      onClick={onClick}
      {...getSafeAnimationProps({
        whileHover: reducedMotion ? {} : cardHoverConfig,
        whileTap: reducedMotion ? {} : cardTapConfig,
      })}
      style={{
        padding: '1.5rem',
        borderRadius: '0.5rem',
        backgroundColor: '#fff',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.div>
  );
};
