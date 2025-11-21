import { motion } from 'framer-motion';
import { useStaggeredScrollReveal } from '@/hooks/useScrollReveal';
import { Card, CardProps } from './Card';
import { staggerItemVariants } from '@/config/motionConfig';

export interface CardGridProps {
  cards: CardProps[];
}

export const CardGrid = ({ cards }: CardGridProps) => {
  const { ref, getItemProps } = useStaggeredScrollReveal({ 
    itemCount: cards.length 
  });

  return (
    <div
      ref={ref as any}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem',
      }}
    >
      {cards.map((card, index) => (
        <motion.div
          key={index}
          {...getItemProps(index)}
          variants={staggerItemVariants}
        >
          <Card {...card} />
        </motion.div>
      ))}
    </div>
  );
};
