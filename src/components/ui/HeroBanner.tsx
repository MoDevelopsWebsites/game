import React from 'react'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'
import Container from '@/components/layout/Container'

export interface HeroBannerProps extends React.HTMLAttributes<HTMLElement> {
  title: string
  subtitle?: string
  description?: string
  primaryAction?: {
    label: string
    onClick?: () => void
    href?: string
  }
  secondaryAction?: {
    label: string
    onClick?: () => void
    href?: string
  }
  background?: 'default' | 'gradient' | 'image'
  backgroundImage?: string
  align?: 'left' | 'center' | 'right'
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const HeroBanner = React.forwardRef<HTMLElement, HeroBannerProps>(
  ({
    className,
    title,
    subtitle,
    description,
    primaryAction,
    secondaryAction,
    background = 'default',
    backgroundImage,
    align = 'left',
    size = 'lg',
    ...props
  }, ref) => {
    const backgrounds = {
      default: 'bg-background',
      gradient: 'bg-gradient-to-br from-primary-50 via-white to-accent-50',
      image: backgroundImage ? `bg-cover bg-center bg-no-repeat` : 'bg-background',
    }
    
    const alignments = {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    }
    
    const sizes = {
      sm: 'py-12',
      md: 'py-16',
      lg: 'py-20',
      xl: 'py-24',
    }
    
    const contentSizes = {
      sm: 'max-w-2xl',
      md: 'max-w-3xl',
      lg: 'max-w-4xl',
      xl: 'max-w-5xl',
    }
    
    return (
      <section
        className={cn(
          'relative overflow-hidden',
          backgrounds[background],
          sizes[size],
          backgroundImage && background === 'image' && {
            backgroundImage: `url(${backgroundImage})`,
          },
          className
        )}
        ref={ref}
        {...props}
      >
        {/* Overlay for image background */}
        {backgroundImage && background === 'image' && (
          <div className="absolute inset-0 bg-black/40" />
        )}
        
        <Container>
          <div
            className={cn(
              'relative z-10 mx-auto',
              alignments[align],
              contentSizes[size]
            )}
          >
            {subtitle && (
              <p className="text-sm font-medium text-primary-600 uppercase tracking-wide mb-2 animate-fade-in">
                {subtitle}
              </p>
            )}
            
            <h1 className={cn(
              'font-bold text-secondary-900 mb-4 animate-slide-up',
              {
                'text-3xl sm:text-4xl': size === 'sm',
                'text-4xl sm:text-5xl': size === 'md',
                'text-5xl sm:text-6xl': size === 'lg',
                'text-6xl sm:text-7xl': size === 'xl',
              }
            )}>
              {title}
            </h1>
            
            {description && (
              <p className={cn(
                'text-secondary-600 mb-8 animate-slide-up',
                {
                  'text-lg': size === 'sm' || size === 'md',
                  'text-xl': size === 'lg' || size === 'xl',
                }
              )}>
                {description}
              </p>
            )}
            
            {(primaryAction || secondaryAction) && (
              <div className={cn(
                'flex flex-col sm:flex-row gap-4 animate-slide-up',
                {
                  'sm:justify-start': align === 'left',
                  'sm:justify-center': align === 'center',
                  'sm:justify-end': align === 'right',
                }
              )}>
                {primaryAction && (
                  primaryAction.href ? (
                    <a href={primaryAction.href}>
                      <Button size="lg" onClick={primaryAction.onClick}>
                        {primaryAction.label}
                      </Button>
                    </a>
                  ) : (
                    <Button size="lg" onClick={primaryAction.onClick}>
                      {primaryAction.label}
                    </Button>
                  )
                )}
                
                {secondaryAction && (
                  secondaryAction.href ? (
                    <a href={secondaryAction.href}>
                      <Button variant="outline" size="lg" onClick={secondaryAction.onClick}>
                        {secondaryAction.label}
                      </Button>
                    </a>
                  ) : (
                    <Button variant="outline" size="lg" onClick={secondaryAction.onClick}>
                      {secondaryAction.label}
                    </Button>
                  )
                )}
              </div>
            )}
          </div>
        </Container>
      </section>
    )
  }
)

HeroBanner.displayName = 'HeroBanner'

export default HeroBanner