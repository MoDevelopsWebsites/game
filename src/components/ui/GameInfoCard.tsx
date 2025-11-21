import React from 'react'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'

export interface GameInfoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  image?: string
  imageAlt?: string
  rating?: number
  maxRating?: number
  genre?: string
  releaseDate?: string
  platform?: string[]
  price?: string
  originalPrice?: string
  badge?: string
  action?: {
    label: string
    onClick?: () => void
    href?: string
  }
  variant?: 'default' | 'compact' | 'featured'
}

const GameInfoCard = React.forwardRef<HTMLDivElement, GameInfoCardProps>(
  ({
    className,
    title,
    description,
    image,
    imageAlt = title,
    rating = 0,
    maxRating = 5,
    genre,
    releaseDate,
    platform = [],
    price,
    originalPrice,
    badge,
    action,
    variant = 'default',
    ...props
  }, ref) => {
    const renderStars = () => {
      return Array.from({ length: maxRating }, (_, i) => (
        <svg
          key={i}
          className={cn(
            'h-4 w-4',
            i < Math.floor(rating) ? 'text-yellow-400' : 'text-secondary-300'
          )}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))
    }
    
    // Compact variant
    if (variant === 'compact') {
      return (
        <div
          className={cn(
            'bg-white rounded-lg border border-secondary-200 p-4 hover:shadow-lg transition-shadow duration-200',
            className
          )}
          ref={ref}
          {...props}
        >
          <div className="flex gap-4">
            {image && (
              <div className="flex-shrink-0">
                <img
                  src={image}
                  alt={imageAlt}
                  className="h-16 w-16 rounded-lg object-cover"
                />
              </div>
            )}
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-secondary-900 truncate">{title}</h3>
                {badge && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                    {badge}
                  </span>
                )}
              </div>
              
              {genre && (
                <p className="text-sm text-secondary-600 truncate">{genre}</p>
              )}
              
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center space-x-1">
                  {renderStars()}
                </div>
                
                {price && (
                  <div className="flex items-center gap-2">
                    {originalPrice && (
                      <span className="text-sm text-secondary-500 line-through">
                        {originalPrice}
                      </span>
                    )}
                    <span className="font-semibold text-primary-600">{price}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )
    }
    
    // Default and featured variant
    return (
      <div
        className={cn(
          'bg-white rounded-xl border border-secondary-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1',
          variant === 'featured' && 'ring-2 ring-primary-500 ring-offset-2',
          className
        )}
        ref={ref}
        {...props}
      >
        {/* Image */}
        {image && (
          <div className="relative h-48 sm:h-56 bg-secondary-100">
            <img
              src={image}
              alt={imageAlt}
              className="w-full h-full object-cover"
            />
            {badge && (
              <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-600 text-white">
                {badge}
              </span>
            )}
          </div>
        )}
        
        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-secondary-900 line-clamp-1">{title}</h3>
            
            {description && (
              <p className="text-secondary-600 line-clamp-2">{description}</p>
            )}
          </div>
          
          {/* Metadata */}
          <div className="space-y-3">
            {rating > 0 && (
              <div className="flex items-center space-x-1">
                {renderStars()}
                <span className="text-sm text-secondary-600 ml-1">
                  {rating.toFixed(1)}/{maxRating}
                </span>
              </div>
            )}
            
            <div className="flex flex-wrap gap-2 text-sm text-secondary-600">
              {genre && <span className="px-2 py-1 bg-secondary-100 rounded">{genre}</span>}
              {releaseDate && <span>Released: {releaseDate}</span>}
            </div>
            
            {platform.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {platform.map((p, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-secondary-100 text-secondary-800"
                  >
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>
          
          {/* Price and Action */}
          <div className="flex items-center justify-between pt-4 border-t border-secondary-100">
            {price && (
              <div className="flex items-center gap-2">
                {originalPrice && (
                  <span className="text-secondary-500 line-through">{originalPrice}</span>
                )}
                <span className="text-xl font-bold text-primary-600">{price}</span>
              </div>
            )}
            
            {action && (
              action.href ? (
                <a href={action.href}>
                  <Button size="sm" onClick={action.onClick}>
                    {action.label}
                  </Button>
                </a>
              ) : (
                <Button size="sm" onClick={action.onClick}>
                  {action.label}
                </Button>
              )
            )}
          </div>
        </div>
      </div>
    )
  }
)

GameInfoCard.displayName = 'GameInfoCard'

export default GameInfoCard