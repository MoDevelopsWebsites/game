# Motion Interactions Documentation

This document describes the Framer Motion animations and interactions implemented in this project, and provides guidance on how to extend and customize them.

## Table of Contents

1. [Overview](#overview)
2. [Core Configuration](#core-configuration)
3. [Implemented Interactions](#implemented-interactions)
4. [Custom Hooks](#custom-hooks)
5. [Components](#components)
6. [Accessibility](#accessibility)
7. [Extending Animations](#extending-animations)
8. [Best Practices](#best-practices)

## Overview

This project uses [Framer Motion](https://www.framer.com/motion/) for all animations and interactions. The animation system is built around a central configuration file that ensures consistency across the application.

### Key Features

- **Consistent timing and easing** - All animations use standardized values
- **Accessibility-first** - Respects `prefers-reduced-motion` preferences
- **Reusable patterns** - Common animations are defined as variants
- **Custom hooks** - Viewport-triggered reveals and parallax effects
- **Performance** - GPU-accelerated transforms for smooth animations

## Core Configuration

All animation configurations are centralized in `/config/motionConfig.ts`. This file exports:

### Easings

```typescript
import { easings } from '@/config/motionConfig';

// Available easings:
easings.easeInOut   // Smooth start and end
easings.easeOut     // Smooth end
easings.easeIn      // Smooth start
easings.spring      // Natural spring physics
easings.springBouncy // More energetic spring
easings.springSmooth // Subtle spring
```

### Durations

```typescript
import { durations } from '@/config/motionConfig';

// Available durations (in seconds):
durations.fast      // 0.2s - Quick interactions
durations.normal    // 0.4s - Standard animations
durations.slow      // 0.6s - Dramatic entrances
durations.verySlow  // 0.8s - Special effects
```

### Animation Variants

Pre-configured animation variants for common patterns:

- `fadeVariants` - Simple fade in/out
- `fadeUpVariants` - Fade with upward motion (hero/section entrances)
- `fadeDownVariants` - Fade with downward motion
- `scaleVariants` - Scale-based transitions
- `slideVariants` - Slide in/out from sides
- `backdropVariants` - Modal backdrop fade
- `modalVariants` - Modal content animation
- `staggerContainerVariants` - Container for staggered children
- `staggerItemVariants` - Items within staggered container

### Interaction Configs

Pre-configured hover and tap states:

```typescript
import { 
  buttonHoverConfig, 
  buttonTapConfig,
  cardHoverConfig,
  cardTapConfig 
} from '@/config/motionConfig';
```

## Implemented Interactions

### 1. Hero Entrance Animations

The hero section uses staggered animations for a dramatic entrance:

```tsx
import { Hero } from '@/components/Hero';

<Hero />
```

**Features:**
- Staggered reveal of heading, description, and buttons
- Smooth fade-up animation
- Automatically respects reduced motion

### 2. Section Scroll Reveals

Sections animate into view as you scroll:

```tsx
import { Section } from '@/components/Section';

<Section title="My Section" delay={200}>
  <p>Content that animates in on scroll</p>
</Section>
```

**Features:**
- Viewport detection using Intersection Observer
- Optional delay parameter for timing control
- Fade-up animation on reveal

### 3. Card Hover/Tap Interactions

Cards respond to user interactions with subtle animations:

```tsx
import { Card } from '@/components/Card';

<Card 
  title="Card Title"
  description="Card description"
  onClick={() => console.log('clicked')}
/>
```

**Features:**
- Hover: Lift effect (y: -8px, scale: 1.02)
- Tap: Subtle press effect (scale: 0.98)
- GPU-accelerated transforms

### 4. Button Micro-interactions

Buttons provide immediate feedback:

```tsx
import { Button } from '@/components/Button';

<Button variant="primary" onClick={handleClick}>
  Click Me
</Button>
```

**Features:**
- Hover: Scale up (1.05)
- Tap: Scale down (0.95)
- Three variants: primary, secondary, outline

### 5. Modal Animations

Modals have smooth entrance and exit animations:

```tsx
import { Modal } from '@/components/Modal';

<Modal 
  isOpen={isOpen}
  onClose={handleClose}
  title="Modal Title"
>
  <p>Modal content</p>
</Modal>
```

**Features:**
- Backdrop fade animation
- Content scale and slide animation
- AnimatePresence for exit animations
- Click outside to close

### 6. Parallax Effects

Create depth with scroll-based parallax:

```tsx
import { ParallaxSection } from '@/components/ParallaxSection';

<ParallaxSection speed={0.7}>
  <p>Content with parallax effect</p>
</ParallaxSection>
```

**Features:**
- Adjustable speed (0-1, where 1 is no parallax)
- Opacity and scale transformations
- Element-based parallax tracking

### 7. Staggered Grid Animations

Card grids with staggered reveal:

```tsx
import { CardGrid } from '@/components/CardGrid';

<CardGrid cards={cardsArray} />
```

**Features:**
- Sequential reveal of cards
- Configurable stagger delay
- Viewport-triggered

## Custom Hooks

### useScrollReveal

Trigger animations when elements enter the viewport:

```tsx
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { motion } from 'framer-motion';

const { ref, isInView } = useScrollReveal({
  threshold: 0.1,      // Trigger at 10% visibility
  triggerOnce: true,   // Only animate once
  rootMargin: '0px 0px -100px 0px', // Offset trigger point
  delay: 0,            // Delay animation (ms)
});

<motion.div
  ref={ref}
  initial={{ opacity: 0, y: 50 }}
  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
>
  Content
</motion.div>
```

### useStaggeredScrollReveal

For multiple items that should reveal in sequence:

```tsx
import { useStaggeredScrollReveal } from '@/hooks/useScrollReveal';

const { ref, getItemProps } = useStaggeredScrollReveal({ 
  itemCount: items.length 
});

<div ref={ref}>
  {items.map((item, index) => (
    <motion.div key={item.id} {...getItemProps(index)}>
      {item.content}
    </motion.div>
  ))}
</div>
```

### useParallax

Create simple parallax effects:

```tsx
import { useParallax } from '@/hooks/useParallax';
import { motion } from 'framer-motion';

const y = useParallax({ speed: 0.5 });

<motion.div style={{ y }}>
  Parallax content
</motion.div>
```

### useElementParallax

More advanced parallax with multiple transformations:

```tsx
import { useElementParallax } from '@/hooks/useParallax';

const { ref, y, scale, opacity } = useElementParallax({ speed: 0.5 });

<motion.div ref={ref} style={{ y, scale, opacity }}>
  Advanced parallax content
</motion.div>
```

## Components

All motion-enabled components are located in `/components/`:

- **Hero.tsx** - Hero section with staggered entrance
- **Section.tsx** - Scroll-reveal section wrapper
- **Card.tsx** - Interactive card with hover/tap
- **Button.tsx** - Animated button component
- **Modal.tsx** - Modal with animations
- **ParallaxSection.tsx** - Parallax wrapper
- **CardGrid.tsx** - Grid with staggered reveals

## Accessibility

### Reduced Motion Support

All animations automatically respect the user's `prefers-reduced-motion` setting:

```typescript
import { prefersReducedMotion, getSafeAnimationProps } from '@/config/motionConfig';

// Check if user prefers reduced motion
const reducedMotion = prefersReducedMotion();

// Apply safe animation props
<motion.div
  {...getSafeAnimationProps({
    initial: 'hidden',
    animate: 'visible',
    variants: fadeUpVariants,
  })}
>
  Content
</motion.div>
```

When reduced motion is preferred:
- Animations are disabled or simplified
- Elements appear instantly without motion
- Interactive transforms (hover/tap) are removed

### Best Practices for Accessibility

1. **Always use `getSafeAnimationProps`** when applying animations
2. **Test with reduced motion enabled** in your OS settings
3. **Keep animations subtle** - avoid excessive motion
4. **Don't rely solely on animation** to convey information
5. **Ensure keyboard navigation works** with animated elements

## Extending Animations

### Creating Custom Variants

Add new variants to `motionConfig.ts`:

```typescript
export const customVariants: Variants = {
  hidden: { 
    opacity: 0,
    rotate: -10,
  },
  visible: { 
    opacity: 1,
    rotate: 0,
    transition: {
      duration: durations.normal,
      ease: easings.easeOut,
    },
  },
};
```

### Creating Custom Hooks

Follow the pattern in existing hooks:

```typescript
import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '@/config/motionConfig';

export const useCustomAnimation = () => {
  const reducedMotion = prefersReducedMotion();
  const [state, setState] = useState(false);

  // Your hook logic here

  return { state, /* other values */ };
};
```

### Adding New Components

When creating new animated components:

1. Import necessary config from `motionConfig.ts`
2. Use `getSafeAnimationProps` for reduced motion support
3. Apply consistent variants and transitions
4. Document the component's animation behavior

Example:

```tsx
import { motion } from 'framer-motion';
import { fadeUpVariants, getSafeAnimationProps } from '@/config/motionConfig';

export const MyComponent = () => {
  return (
    <motion.div
      {...getSafeAnimationProps({
        initial: 'hidden',
        animate: 'visible',
        variants: fadeUpVariants,
      })}
    >
      Content
    </motion.div>
  );
};
```

## Best Practices

### Performance

1. **Use transforms** (x, y, scale, rotate) instead of layout properties (width, height, top, left)
2. **Prefer opacity** over visibility for show/hide
3. **Use `will-change` sparingly** - Framer Motion handles this automatically
4. **Avoid animating** during scroll on mobile when possible
5. **Test on low-end devices** to ensure smooth performance

### Animation Design

1. **Keep it subtle** - Animations should enhance, not distract
2. **Be consistent** - Use the same timings/easings for similar interactions
3. **Respect context** - Hero sections can be more dramatic, UI elements should be quick
4. **Consider timing** - Fast for feedback (buttons), slow for emphasis (sections)
5. **Test the flow** - Watch the entire page animation sequence

### Code Organization

1. **Centralize configuration** - Add new variants to `motionConfig.ts`
2. **Create reusable components** - Don't repeat animation code
3. **Use custom hooks** - Extract complex animation logic
4. **Document new patterns** - Update this file when adding new animations
5. **Type everything** - Use TypeScript for animation props

### Testing

1. **Test reduced motion** - Enable in OS settings and verify behavior
2. **Test all interactions** - Hover, tap, keyboard navigation
3. **Test on mobile** - Touch interactions and performance
4. **Test scroll reveals** - Ensure they trigger at appropriate times
5. **Test modals** - Open/close animations and backdrop behavior

## Examples

### Basic Fade In

```tsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.4 }}
>
  Content
</motion.div>
```

### Scroll-Triggered Animation

```tsx
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { fadeUpVariants } from '@/config/motionConfig';

const { ref, controls } = useScrollReveal();

<motion.div
  ref={ref}
  {...controls}
  variants={fadeUpVariants}
>
  Content
</motion.div>
```

### Interactive Card

```tsx
import { cardHoverConfig, cardTapConfig } from '@/config/motionConfig';

<motion.div
  whileHover={cardHoverConfig}
  whileTap={cardTapConfig}
>
  Card content
</motion.div>
```

### Staggered List

```tsx
import { staggerContainerVariants, staggerItemVariants } from '@/config/motionConfig';

<motion.ul
  initial="hidden"
  animate="visible"
  variants={staggerContainerVariants}
>
  {items.map(item => (
    <motion.li key={item.id} variants={staggerItemVariants}>
      {item.name}
    </motion.li>
  ))}
</motion.ul>
```

## Troubleshooting

### Animations not working

1. Check that Framer Motion is installed: `npm install framer-motion`
2. Ensure you're using client components: `'use client'` directive
3. Verify initial/animate values are different
4. Check console for errors

### Animations too fast/slow

- Adjust durations in `motionConfig.ts`
- Use different duration presets (fast, normal, slow)
- Consider spring physics for natural motion

### Scroll reveals not triggering

- Check viewport threshold values
- Verify rootMargin settings
- Ensure element is actually scrolled into view
- Check if triggerOnce is preventing re-animation

### Performance issues

- Reduce number of simultaneous animations
- Simplify parallax calculations
- Use transform properties instead of layout properties
- Test on target devices

## Resources

- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Framer Motion Examples](https://www.framer.com/motion/examples/)
- [Web Animation Performance](https://web.dev/animations/)
- [Reduced Motion Media Query](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)

## Support

For questions or issues related to motion interactions:

1. Review this documentation
2. Check existing components for examples
3. Consult the Framer Motion documentation
4. Review `motionConfig.ts` for available options
