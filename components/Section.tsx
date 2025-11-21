import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { fadeUpVariants } from '@/config/motionConfig';

export interface SectionProps {
  title: string;
  children: React.ReactNode;
  delay?: number;
}

export const Section = ({ title, children, delay = 0 }: SectionProps) => {
  const { ref, controls } = useScrollReveal({ delay });

  return (
    <motion.section
      ref={ref as any}
      {...controls}
      variants={fadeUpVariants}
      style={{
        padding: '4rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>{title}</h2>
      {children}
    </motion.section>
  );
};
