'use client';

import { useState } from 'react';
import { Hero } from '@/components/Hero';
import { Section } from '@/components/Section';
import { CardGrid } from '@/components/CardGrid';
import { Modal } from '@/components/Modal';
import { Button } from '@/components/Button';
import { ParallaxSection } from '@/components/ParallaxSection';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const cards = [
    {
      title: 'Smooth Animations',
      description: 'All animations use consistent easing and timing from motionConfig.ts',
    },
    {
      title: 'Hover Interactions',
      description: 'Cards and buttons respond to hover with subtle scale and movement',
    },
    {
      title: 'Scroll Reveals',
      description: 'Elements animate into view as you scroll using custom hooks',
    },
    {
      title: 'Reduced Motion',
      description: 'Respects user preferences for reduced motion automatically',
    },
    {
      title: 'Modal Animations',
      description: 'Smooth open/close transitions with backdrop fade',
    },
    {
      title: 'Parallax Effects',
      description: 'Subtle depth with scroll-based transformations',
    },
  ];

  return (
    <main>
      <Hero />

      <Section title="Features">
        <CardGrid cards={cards} />
      </Section>

      <ParallaxSection speed={0.7}>
        <Section title="Parallax Section">
          <p style={{ fontSize: '1.125rem', lineHeight: 1.7 }}>
            This section has a subtle parallax effect as you scroll. The content
            moves at a different speed than the scroll, creating a sense of depth.
            Notice how the opacity and scale also change slightly.
          </p>
        </Section>
      </ParallaxSection>

      <Section title="Interactive Elements" delay={200}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Button variant="primary" onClick={() => setIsModalOpen(true)}>
            Open Modal
          </Button>
          <Button variant="secondary">
            Secondary Action
          </Button>
          <Button variant="outline">
            Outlined Button
          </Button>
        </div>
      </Section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Modal with Animations"
      >
        <p style={{ lineHeight: 1.6, color: '#4b5563' }}>
          This modal demonstrates smooth entrance and exit animations. The backdrop
          fades in/out while the modal content scales and slides up. These animations
          are configured in motionConfig.ts and automatically respect reduced motion
          preferences.
        </p>
        <div style={{ marginTop: '1.5rem' }}>
          <Button variant="primary" onClick={() => setIsModalOpen(false)}>
            Close
          </Button>
        </div>
      </Modal>
    </main>
  );
}
