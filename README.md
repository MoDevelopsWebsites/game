# Motion Interactions Demo

A Next.js project showcasing comprehensive Framer Motion animations and interactions with a focus on consistency, accessibility, and extensibility.

## Features

- ✨ **Smooth Animations** - Entrance transitions for hero and sections
- 🎯 **Micro-interactions** - Hover/tap effects on cards and buttons
- 🪟 **Modal Animations** - Smooth open/close with backdrop transitions
- 📜 **Scroll Reveals** - Viewport-triggered animations with custom hooks
- 🌊 **Parallax Effects** - Subtle depth with scroll-based transformations
- ⚙️ **Centralized Config** - Standardized easing/duration in `motionConfig.ts`
- ♿ **Accessibility First** - Respects `prefers-reduced-motion` preferences
- 🎨 **Reusable Components** - Pre-built animated components
- 📚 **Comprehensive Docs** - Full documentation on extending animations

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the demo.

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Demo page with all interactions
├── components/
│   ├── Hero.tsx            # Hero section with staggered entrance
│   ├── Section.tsx         # Scroll-reveal section wrapper
│   ├── Card.tsx            # Interactive card component
│   ├── Button.tsx          # Animated button component
│   ├── Modal.tsx           # Modal with animations
│   ├── ParallaxSection.tsx # Parallax wrapper
│   └── CardGrid.tsx        # Grid with staggered reveals
├── config/
│   └── motionConfig.ts     # Central animation configuration
├── hooks/
│   ├── useScrollReveal.ts  # Viewport-triggered reveals
│   └── useParallax.ts      # Parallax scroll effects
└── MOTION_INTERACTIONS.md  # Comprehensive documentation
```

## Quick Start Guide

### Using Pre-configured Components

```tsx
import { Hero } from '@/components/Hero';
import { Section } from '@/components/Section';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Modal } from '@/components/Modal';

export default function Page() {
  return (
    <>
      <Hero />
      
      <Section title="My Section">
        <Card 
          title="Card Title"
          description="Card description"
        />
      </Section>
      
      <Button onClick={handleClick}>
        Click Me
      </Button>
      
      <Modal isOpen={isOpen} onClose={handleClose} title="Modal">
        Content
      </Modal>
    </>
  );
}
```

### Using Custom Hooks

```tsx
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { motion } from 'framer-motion';

const { ref, isInView } = useScrollReveal();

<motion.div
  ref={ref}
  initial={{ opacity: 0, y: 50 }}
  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
>
  Content that reveals on scroll
</motion.div>
```

### Using Motion Config

```tsx
import { 
  fadeUpVariants,
  buttonHoverConfig,
  durations,
  easings 
} from '@/config/motionConfig';

<motion.div
  variants={fadeUpVariants}
  initial="hidden"
  animate="visible"
/>
```

## Documentation

See [MOTION_INTERACTIONS.md](./MOTION_INTERACTIONS.md) for comprehensive documentation including:

- Complete API reference for all components and hooks
- Guide to extending and customizing animations
- Accessibility best practices
- Performance optimization tips
- Troubleshooting common issues

## Key Concepts

### Centralized Configuration

All animation timings, easings, and variants are defined in `/config/motionConfig.ts`. This ensures consistency across the entire application and makes it easy to update animations globally.

### Accessibility

Every animation automatically respects the user's `prefers-reduced-motion` setting. Use the `getSafeAnimationProps` utility to ensure your custom animations are accessible:

```tsx
import { getSafeAnimationProps } from '@/config/motionConfig';

<motion.div
  {...getSafeAnimationProps({
    initial: 'hidden',
    animate: 'visible',
  })}
>
  Content
</motion.div>
```

### Custom Hooks

Two main hooks provide advanced functionality:

- `useScrollReveal` - Trigger animations when elements enter viewport
- `useParallax` - Create scroll-based parallax effects

Both automatically handle reduced motion preferences.

## Built With

- [Next.js 14](https://nextjs.org/) - React framework
- [React 18](https://react.dev/) - UI library
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [TypeScript](https://www.typescriptlang.org/) - Type safety

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run type-check # Run TypeScript type checking
```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Performance

All animations use GPU-accelerated transforms (translate, scale, rotate) and opacity for optimal performance. The project follows best practices for:

- Efficient re-renders
- Minimal layout thrashing
- Smooth 60fps animations
- Mobile performance

## Contributing

When adding new animations:

1. Add configuration to `motionConfig.ts`
2. Use `getSafeAnimationProps` for accessibility
3. Create reusable components when appropriate
4. Update `MOTION_INTERACTIONS.md` documentation
5. Test with reduced motion enabled

## License

MIT

## Learn More

- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Web Animations Best Practices](https://web.dev/animations/)
