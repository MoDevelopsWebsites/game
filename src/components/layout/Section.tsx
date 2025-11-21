import React from 'react'
import { cn } from '@/lib/utils'

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id?: string
  children: React.ReactNode
  variant?: 'default' | 'muted' | 'accent' | 'primary'
  py?: 'sm' | 'md' | 'lg' | 'xl' | '2xl'
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, id, children, variant = 'default', py = 'lg', ...props }, ref) => {
    const variants = {
      default: 'bg-background',
      muted: 'bg-secondary-50',
      accent: 'bg-accent-50',
      primary: 'bg-primary-50',
    }
    
    const paddingY = {
      sm: 'py-8',
      md: 'py-12',
      lg: 'py-16',
      xl: 'py-20',
      '2xl': 'py-24',
    }
    
    return (
      <section
        id={id}
        className={cn(variants[variant], paddingY[py], className)}
        ref={ref}
        {...props}
      >
        {children}
      </section>
    )
  }
)

Section.displayName = 'Section'

export default Section