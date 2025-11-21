# Animation Examples

This document provides practical examples for implementing various animation patterns in your application.

## Table of Contents

1. [Basic Examples](#basic-examples)
2. [Scroll Animations](#scroll-animations)
3. [Interactive Elements](#interactive-elements)
4. [Page Transitions](#page-transitions)
5. [Advanced Patterns](#advanced-patterns)

## Basic Examples

### Simple Fade In

```tsx
import { motion } from 'framer-motion';
import { fadeVariants } from '@/config/motionConfig';

export const FadeInComponent = () => {
  return (
    <motion.div
      variants={fadeVariants}
      initial="hidden"
      animate="visible"
    >
      This content fades in
    </motion.div>
  );
};
```

### Fade Up on Mount

```tsx
import { motion } from 'framer-motion';
import { fadeUpVariants } from '@/config/motionConfig';

export const FadeUpComponent = () => {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      animate="visible"
    >
      This content fades up
    </motion.div>
  );
};
```

### Staggered Children

```tsx
import { motion } from 'framer-motion';
import { staggerContainerVariants, staggerItemVariants } from '@/config/motionConfig';

export const StaggeredList = ({ items }) => {
  return (
    <motion.ul
      variants={staggerContainerVariants}
      initial="hidden"
      animate="visible"
    >
      {items.map((item) => (
        <motion.li key={item.id} variants={staggerItemVariants}>
          {item.text}
        </motion.li>
      ))}
    </motion.ul>
  );
};
```

## Scroll Animations

### Basic Scroll Reveal

```tsx
'use client';

import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { fadeUpVariants } from '@/config/motionConfig';

export const ScrollRevealSection = () => {
  const { ref, controls } = useScrollReveal();

  return (
    <motion.section
      ref={ref}
      {...controls}
      variants={fadeUpVariants}
    >
      <h2>This section animates when scrolled into view</h2>
      <p>Content here...</p>
    </motion.section>
  );
};
```

### Scroll Reveal with Delay

```tsx
'use client';

import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { fadeUpVariants } from '@/config/motionConfig';

export const DelayedReveal = () => {
  const { ref, controls } = useScrollReveal({ delay: 300 });

  return (
    <motion.div
      ref={ref}
      {...controls}
      variants={fadeUpVariants}
    >
      Appears 300ms after entering viewport
    </motion.div>
  );
};
```

### Staggered Scroll Reveal

```tsx
'use client';

import { motion } from 'framer-motion';
import { useStaggeredScrollReveal } from '@/hooks/useScrollReveal';
import { staggerItemVariants } from '@/config/motionConfig';

export const StaggeredCards = ({ cards }) => {
  const { ref, getItemProps } = useStaggeredScrollReveal({ 
    itemCount: cards.length 
  });

  return (
    <div ref={ref} style={{ display: 'grid', gap: '1rem' }}>
      {cards.map((card, index) => (
        <motion.div
          key={card.id}
          {...getItemProps(index)}
          variants={staggerItemVariants}
        >
          <h3>{card.title}</h3>
          <p>{card.description}</p>
        </motion.div>
      ))}
    </div>
  );
};
```

### Parallax Background

```tsx
'use client';

import { motion } from 'framer-motion';
import { useElementParallax } from '@/hooks/useParallax';

export const ParallaxBackground = () => {
  const { ref, y, opacity } = useElementParallax({ speed: 0.5 });

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <motion.div
        ref={ref}
        style={{ 
          y, 
          opacity,
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/background.jpg)',
          backgroundSize: 'cover',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1 }}>
        Foreground content
      </div>
    </div>
  );
};
```

## Interactive Elements

### Hover Card

```tsx
import { motion } from 'framer-motion';
import { cardHoverConfig, cardTapConfig } from '@/config/motionConfig';

export const InteractiveCard = ({ title, description, onClick }) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={cardHoverConfig}
      whileTap={cardTapConfig}
      style={{
        padding: '1.5rem',
        borderRadius: '0.5rem',
        backgroundColor: '#fff',
        cursor: 'pointer',
      }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
    </motion.div>
  );
};
```

### Animated Button

```tsx
import { motion } from 'framer-motion';
import { buttonHoverConfig, buttonTapConfig } from '@/config/motionConfig';

export const AnimatedButton = ({ children, onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={buttonHoverConfig}
      whileTap={buttonTapConfig}
      style={{
        padding: '0.75rem 1.5rem',
        borderRadius: '0.375rem',
        border: 'none',
        backgroundColor: '#3b82f6',
        color: '#fff',
        cursor: 'pointer',
      }}
    >
      {children}
    </motion.button>
  );
};
```

### Toggle Switch

```tsx
import { motion } from 'framer-motion';
import { useState } from 'react';
import { transitions } from '@/config/motionConfig';

export const ToggleSwitch = ({ onToggle }) => {
  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn(!isOn);
    onToggle?.(!isOn);
  };

  return (
    <motion.div
      onClick={handleToggle}
      animate={{ backgroundColor: isOn ? '#3b82f6' : '#d1d5db' }}
      transition={transitions.fast}
      style={{
        width: '60px',
        height: '32px',
        borderRadius: '16px',
        padding: '4px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: isOn ? 'flex-end' : 'flex-start',
      }}
    >
      <motion.div
        layout
        transition={transitions.springSmooth}
        style={{
          width: '24px',
          height: '24px',
          borderRadius: '12px',
          backgroundColor: '#fff',
        }}
      />
    </motion.div>
  );
};
```

## Page Transitions

### Modal

```tsx
import { motion, AnimatePresence } from 'framer-motion';
import { backdropVariants, modalVariants } from '@/config/motionConfig';

export const AnimatedModal = ({ isOpen, onClose, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              zIndex: 50,
            }}
          />
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              backgroundColor: '#fff',
              borderRadius: '0.5rem',
              padding: '2rem',
              zIndex: 51,
            }}
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
```

### Drawer/Sidebar

```tsx
import { motion, AnimatePresence } from 'framer-motion';
import { slideVariants, backdropVariants } from '@/config/motionConfig';

export const Drawer = ({ isOpen, onClose, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              zIndex: 40,
            }}
          />
          <motion.aside
            variants={slideVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{
              position: 'fixed',
              left: 0,
              top: 0,
              bottom: 0,
              width: '300px',
              backgroundColor: '#fff',
              zIndex: 41,
              padding: '1rem',
            }}
          >
            {children}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
```

### Toast Notification

```tsx
import { motion, AnimatePresence } from 'framer-motion';
import { durations, easings } from '@/config/motionConfig';

const toastVariants = {
  hidden: { 
    opacity: 0, 
    y: 50, 
    scale: 0.3 
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      duration: durations.normal,
      ease: easings.springSmooth,
    },
  },
  exit: { 
    opacity: 0,
    scale: 0.5,
    transition: {
      duration: durations.fast,
      ease: easings.easeIn,
    },
  },
};

export const Toast = ({ message, isVisible }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          variants={toastVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            backgroundColor: '#1f2937',
            color: '#fff',
            padding: '1rem 1.5rem',
            borderRadius: '0.5rem',
            zIndex: 100,
          }}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
```

## Advanced Patterns

### Morphing Shape

```tsx
import { motion } from 'framer-motion';
import { useState } from 'react';
import { transitions } from '@/config/motionConfig';

export const MorphingShape = () => {
  const [isCircle, setIsCircle] = useState(true);

  return (
    <motion.div
      onClick={() => setIsCircle(!isCircle)}
      animate={{
        borderRadius: isCircle ? '50%' : '0%',
        rotate: isCircle ? 0 : 180,
      }}
      transition={transitions.springBouncy}
      style={{
        width: '100px',
        height: '100px',
        backgroundColor: '#3b82f6',
        cursor: 'pointer',
      }}
    />
  );
};
```

### Drag and Drop

```tsx
import { motion } from 'framer-motion';
import { durations } from '@/config/motionConfig';

export const DraggableBox = () => {
  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 300, top: 0, bottom: 300 }}
      dragElastic={0.2}
      dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
      whileDrag={{ scale: 1.1, cursor: 'grabbing' }}
      style={{
        width: '100px',
        height: '100px',
        backgroundColor: '#3b82f6',
        borderRadius: '0.5rem',
        cursor: 'grab',
      }}
    />
  );
};
```

### Animated Counter

```tsx
import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

export const AnimatedCounter = ({ value }) => {
  const spring = useSpring(0, { stiffness: 100, damping: 30 });
  const display = useTransform(spring, (current) =>
    Math.round(current).toLocaleString()
  );

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span>{display}</motion.span>;
};
```

### Scroll Progress Bar

```tsx
'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        backgroundColor: '#3b82f6',
        transformOrigin: '0%',
        zIndex: 100,
      }}
    />
  );
};
```

### List Reordering

```tsx
import { motion, Reorder } from 'framer-motion';
import { useState } from 'react';

export const ReorderableList = ({ initialItems }) => {
  const [items, setItems] = useState(initialItems);

  return (
    <Reorder.Group values={items} onReorder={setItems}>
      {items.map((item) => (
        <Reorder.Item key={item.id} value={item}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileDrag={{ scale: 1.05 }}
            style={{
              padding: '1rem',
              marginBottom: '0.5rem',
              backgroundColor: '#fff',
              borderRadius: '0.5rem',
              cursor: 'grab',
            }}
          >
            {item.text}
          </motion.div>
        </Reorder.Item>
      ))}
    </Reorder.Group>
  );
};
```

### Animated Presence with Layout

```tsx
import { motion, AnimatePresence } from 'framer-motion';
import { staggerItemVariants } from '@/config/motionConfig';

export const AnimatedGrid = ({ items, onRemove }) => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
      <AnimatePresence mode="popLayout">
        {items.map((item) => (
          <motion.div
            key={item.id}
            variants={staggerItemVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.8 }}
            layout
            onClick={() => onRemove(item.id)}
            style={{
              padding: '2rem',
              backgroundColor: '#fff',
              borderRadius: '0.5rem',
              cursor: 'pointer',
            }}
          >
            {item.content}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
```

## Tips and Tricks

### Performance Optimization

Use `layout` prop for automatic layout animations:

```tsx
<motion.div layout>
  Content that animates position changes
</motion.div>
```

### Gesture Combinations

Combine multiple gestures:

```tsx
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  whileDrag={{ scale: 1.1 }}
  drag
>
  Multi-gesture element
</motion.div>
```

### Exit Animations

Always wrap with AnimatePresence for exit animations:

```tsx
<AnimatePresence>
  {isVisible && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      Content
    </motion.div>
  )}
</AnimatePresence>
```

### Reduced Motion Safe Patterns

Always respect user preferences:

```tsx
import { getSafeAnimationProps } from '@/config/motionConfig';

<motion.div
  {...getSafeAnimationProps({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  })}
>
  Content
</motion.div>
```

## More Resources

- See [MOTION_INTERACTIONS.md](./MOTION_INTERACTIONS.md) for full documentation
- Check [Framer Motion documentation](https://www.framer.com/motion/) for advanced features
- Explore the `/components` directory for production-ready examples
