import React, { useState } from 'react'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'

export interface NavItem {
  label: string
  href: string
  onClick?: () => void
}

export interface NavigationBarProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode
  items?: NavItem[]
  cta?: {
    label: string
    onClick?: () => void
    href?: string
  }
  variant?: 'default' | 'transparent' | 'sticky'
}

const NavigationBar = React.forwardRef<HTMLElement, NavigationBarProps>(
  ({ className, logo, items = [], cta, variant = 'default', ...props }, ref) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    
    const baseClasses = 'w-full border-b border-secondary-200 transition-all duration-200'
    const variants = {
      default: 'bg-white/95 backdrop-blur-sm',
      transparent: 'bg-transparent',
      sticky: 'sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm',
    }
    
    return (
      <nav
        className={cn(baseClasses, variants[variant], className)}
        ref={ref}
        {...props}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              {logo || (
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-lg bg-primary-600 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">UI</span>
                  </div>
                  <span className="ml-2 text-xl font-semibold text-secondary-900">Components</span>
                </div>
              )}
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {items.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    onClick={item.onClick}
                    className="text-secondary-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition-colors focus-ring"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            
            {/* CTA Button */}
            {cta && (
              <div className="hidden md:block">
                {cta.href ? (
                  <a href={cta.href}>
                    <Button onClick={cta.onClick}>{cta.label}</Button>
                  </a>
                ) : (
                  <Button onClick={cta.onClick}>{cta.label}</Button>
                )}
              </div>
            )}
            
            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-secondary-700 hover:text-primary-600 hover:bg-secondary-100 focus-ring"
                aria-expanded={isMobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                <svg
                  className="h-6 w-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-secondary-200">
              {items.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  onClick={(e) => {
                    item.onClick?.()
                    setIsMobileMenuOpen(false)
                  }}
                  className="text-secondary-700 hover:text-primary-600 hover:bg-secondary-50 block px-3 py-2 rounded-md text-base font-medium transition-colors focus-ring"
                >
                  {item.label}
                </a>
              ))}
              {cta && (
                <div className="pt-2">
                  {cta.href ? (
                    <a href={cta.href}>
                      <Button
                        className="w-full"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {cta.label}
                      </Button>
                    </a>
                  ) : (
                    <Button
                      className="w-full"
                      onClick={() => {
                        cta.onClick?.()
                        setIsMobileMenuOpen(false)
                      }}
                    >
                      {cta.label}
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    )
  }
)

NavigationBar.displayName = 'NavigationBar'

export default NavigationBar