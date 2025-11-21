# UI Components Library

A comprehensive collection of reusable, accessible, and responsive React components styled with Tailwind CSS.

## Features

- 🎨 **Beautiful Design** - Modern, clean components with consistent styling
- 📱 **Responsive** - Mobile-first design that works on all devices
- ♿ **Accessible** - Built with ARIA attributes and keyboard navigation
- 🔧 **Customizable** - Easy to customize with Tailwind utilities
- 📦 **TypeScript** - Full TypeScript support with comprehensive types
- ⚡ **Performance** - Lightweight and optimized for production

## Components

### Core UI Components

- **Button** - Multiple variants (primary, secondary, outline, ghost, link, destructive)
- **NavigationBar** - Responsive navigation with mobile menu
- **HeroBanner** - Flexible hero section with actions and backgrounds
- **GameInfoCard** - Feature-rich card for game/product information
- **TestimonialTile** - Customer testimonials with ratings
- **FeatureTile** - Feature showcase with icons and images
- **Modal/Dialog** - Accessible modal with focus management

### Layout Components

- **Container** - Responsive container with max-width constraints
- **Section** - Section component with spacing and background variants

## Quick Start

```bash
npm install
npm run dev
```

## Usage Examples

### Button
```tsx
import { Button } from '@/components'

<Button variant="primary" onClick={() => console.log('clicked')}>
  Click me
</Button>
```

### NavigationBar
```tsx
import { NavigationBar } from '@/components'

<NavigationBar
  items={[
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' }
  ]}
  cta={{ label: 'Sign Up', onClick: handleSignup }}
/>
```

### GameInfoCard
```tsx
import { GameInfoCard } from '@/components'

<GameInfoCard
  title="Space Adventure"
  description="Explore the galaxy in this epic game"
  image="/game-cover.jpg"
  rating={4.5}
  genre="Adventure"
  platform={["PC", "PlayStation", "Xbox"]}
  price="$59.99"
  action={{ label: "Play Now", onClick: handlePlay }}
/>
```

### Modal
```tsx
import { Modal, Button } from '@/components'

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Modal Title"
  footer={
    <>
      <Button variant="outline" onClick={() => setIsOpen(false)}>
        Cancel
      </Button>
      <Button onClick={handleSubmit}>Submit</Button>
    </>
  }
>
  <p>Modal content goes here</p>
</Modal>
```

## Design System

The library uses a comprehensive design token system:

### Colors
- **Primary**: Blue palette (50-950)
- **Secondary**: Gray palette (50-950)
- **Accent**: Purple palette (50-950)

### Typography
- **Font Family**: Inter (sans-serif)
- **Weights**: 100-900
- **Sizes**: Responsive text utilities

### Spacing
- **Base**: 4px grid system
- **Extended**: Custom values for consistent layouts

### Animations
- **Fade In**: `animate-fade-in`
- **Slide Up**: `animate-slide-up`
- **Scale In**: `animate-scale-in`

## Accessibility

All components include:
- Focus management and proper tab order
- ARIA attributes for screen readers
- Keyboard navigation support
- WCAG compliant color contrast
- Semantic HTML5 elements

## Responsive Design

Built mobile-first with:
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Tailwind's responsive utilities
- Flexible grid and flexbox layouts
- Touch-friendly sizing

## Customization

The library is built on Tailwind CSS and can be easily customized by modifying the `tailwind.config.js` file. Components use the `cn()` utility for combining classes, making it simple to override styles.

## License

MIT License - feel free to use in your projects!