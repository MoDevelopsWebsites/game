import { motion, HTMLMotionProps } from 'framer-motion';
import {
  buttonHoverConfig,
  buttonTapConfig,
  getSafeAnimationProps,
  prefersReducedMotion,
} from '@/config/motionConfig';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
}

export const Button = ({ 
  children, 
  variant = 'primary',
  ...props 
}: ButtonProps) => {
  const reducedMotion = prefersReducedMotion();

  const baseStyles = {
    padding: '0.75rem 1.5rem',
    borderRadius: '0.375rem',
    border: 'none',
    fontSize: '1rem',
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
  };

  const variantStyles = {
    primary: {
      backgroundColor: '#3b82f6',
      color: '#fff',
    },
    secondary: {
      backgroundColor: '#6b7280',
      color: '#fff',
    },
    outline: {
      backgroundColor: 'transparent',
      color: '#3b82f6',
      border: '2px solid #3b82f6',
    },
  };

  return (
    <motion.button
      {...props}
      {...getSafeAnimationProps({
        whileHover: reducedMotion ? {} : buttonHoverConfig,
        whileTap: reducedMotion ? {} : buttonTapConfig,
      })}
      style={{
        ...baseStyles,
        ...variantStyles[variant],
        ...props.style,
      }}
    >
      {children}
    </motion.button>
  );
};
