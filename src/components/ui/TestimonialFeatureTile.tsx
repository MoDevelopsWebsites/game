import React from 'react'
import { cn } from '@/lib/utils'

// Testimonial Tile Component
export interface TestimonialTileProps extends React.HTMLAttributes<HTMLDivElement> {
  quote: string
  author: string
  role?: string
  company?: string
  avatar?: string
  avatarAlt?: string
  rating?: number
  variant?: 'default' | 'feature' | 'minimal'
}

export const TestimonialTile = React.forwardRef<HTMLDivElement, TestimonialTileProps>(
  ({
    className,
    quote,
    author,
    role,
    company,
    avatar,
    avatarAlt = author,
    rating = 0,
    variant = 'default',
    ...props
  }, ref) => {
    const renderStars = () => {
      return Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={cn(
            'h-4 w-4',
            i < rating ? 'text-yellow-400' : 'text-secondary-300'
          )}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))
    }
    
    return (
      <div
        className={cn(
          'bg-white rounded-xl border border-secondary-200 p-6 shadow-sm hover:shadow-md transition-shadow duration-200',
          variant === 'feature' && 'bg-gradient-to-br from-primary-50 to-white ring-2 ring-primary-100',
          variant === 'minimal' && 'border-none shadow-none p-4',
          className
        )}
        ref={ref}
        {...props}
      >
        {/* Rating */}
        {rating > 0 && (
          <div className="flex items-center space-x-1 mb-4">
            {renderStars()}
          </div>
        )}
        
        {/* Quote */}
        <blockquote className="text-secondary-700 italic mb-6">
          "{quote}"
        </blockquote>
        
        {/* Author */}
        <div className="flex items-center gap-3">
          {avatar && (
            <img
              src={avatar}
              alt={avatarAlt}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-secondary-100"
            />
          )}
          <div>
            <div className="font-semibold text-secondary-900">{author}</div>
            {(role || company) && (
              <div className="text-sm text-secondary-600">
                {role && `${role}`}
                {role && company && ', '}
                {company && `${company}`}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
)

TestimonialTile.displayName = 'TestimonialTile'

// Feature Tile Component
export interface FeatureTileProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  icon?: React.ReactNode
  image?: string
  imageAlt?: string
  variant?: 'default' | 'icon' | 'image' | 'minimal'
  direction?: 'vertical' | 'horizontal'
}

export const FeatureTile = React.forwardRef<HTMLDivElement, FeatureTileProps>(
  ({
    className,
    title,
    description,
    icon,
    image,
    imageAlt = title,
    variant = 'default',
    direction = 'vertical',
    ...props
  }, ref) => {
    const isHorizontal = direction === 'horizontal'
    
    return (
      <div
        className={cn(
          'bg-white rounded-xl border border-secondary-200 p-6 shadow-sm hover:shadow-md transition-all duration-200',
          isHorizontal && 'flex gap-6 items-center',
          variant === 'minimal' && 'border-none shadow-none p-4',
          className
        )}
        ref={ref}
        {...props}
      >
        {/* Icon or Image */}
        {(icon || image) && (
          <div
            className={cn(
              'flex-shrink-0',
              !isHorizontal && 'mb-4',
              variant === 'icon' && 'w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600',
              variant === 'image' && image && 'w-full h-48 bg-secondary-100 rounded-lg overflow-hidden',
              isHorizontal && variant === 'image' && image && 'w-24 h-24'
            )}
          >
            {variant === 'icon' && icon}
            {variant === 'image' && image && (
              <img
                src={image}
                alt={imageAlt}
                className={cn(
                  'w-full h-full object-cover',
                  isHorizontal && 'rounded-lg'
                )}
              />
            )}
          </div>
        )}
        
        {/* Content */}
        <div className={cn(isHorizontal && 'flex-1')}>
          <h3 className="text-lg font-semibold text-secondary-900 mb-2">{title}</h3>
          {description && (
            <p className="text-secondary-600 leading-relaxed">{description}</p>
          )}
        </div>
      </div>
    )
  }
)

FeatureTile.displayName = 'FeatureTile'

export default TestimonialTile