'use client'

import React, { useState } from 'react'
import {
  Button,
  NavigationBar,
  HeroBanner,
  GameInfoCard,
  TestimonialTile,
  FeatureTile,
  Modal,
  Container,
  Section,
  type NavItem,
} from '@/components'

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  const navItems: NavItem[] = [
    { label: 'Components', href: '#components' },
    { label: 'Documentation', href: '#docs' },
    { label: 'Examples', href: '#examples' },
  ]
  
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <NavigationBar
        logo={
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-lg bg-primary-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">UI</span>
            </div>
            <span className="ml-2 text-xl font-semibold text-secondary-900">Components</span>
          </div>
        }
        items={navItems}
        cta={{
          label: 'Get Started',
          onClick: () => setIsModalOpen(true),
        }}
        variant="sticky"
      />
      
      {/* Hero Section */}
      <HeroBanner
        title="Beautiful UI Components Built with Tailwind"
        subtitle="Component Library"
        description="A comprehensive collection of reusable, accessible, and responsive React components styled with Tailwind CSS. Perfect for building modern web applications."
        primaryAction={{
          label: 'View Components',
          onClick: () => document.getElementById('components')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        secondaryAction={{
          label: 'Documentation',
          onClick: () => document.getElementById('docs')?.scrollIntoView({ behavior: 'smooth' }),
        }}
        background="gradient"
        size="lg"
      />
      
      {/* Components Section */}
      <Section id="components" variant="muted" py="xl">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">Core Components</h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Explore our collection of production-ready UI components
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Button Examples */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Button Variants</h3>
              <div className="space-y-3">
                <Button variant="primary" className="w-full">Primary Button</Button>
                <Button variant="secondary" className="w-full">Secondary Button</Button>
                <Button variant="outline" className="w-full">Outline Button</Button>
                <Button variant="ghost" className="w-full">Ghost Button</Button>
                <Button variant="link" className="w-full">Link Button</Button>
                <Button variant="destructive" className="w-full">Destructive Button</Button>
              </div>
            </div>
            
            {/* Game Card Examples */}
            <div className="space-y-4">
              <GameInfoCard
                title="Space Adventure"
                description="Explore the galaxy in this epic space simulation game with stunning graphics and immersive gameplay."
                image="https://images.unsplash.com/photo-1446776811953-b23d579212c5?w=400&h=300&fit=crop"
                rating={4.5}
                genre="Adventure"
                releaseDate="2024"
                platform={["PC", "PlayStation", "Xbox"]}
                price="$59.99"
                originalPrice="$79.99"
                badge="Best Seller"
                action={{
                  label: "Play Now",
                  onClick: () => console.log("Play clicked"),
                }}
              />
            </div>
            
            {/* Testimonial Example */}
            <div>
              <TestimonialTile
                quote="This component library has completely transformed our development workflow. The components are beautiful, accessible, and incredibly easy to customize."
                author="Sarah Johnson"
                role="Senior Developer"
                company="TechCorp"
                avatar="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
                rating={5}
                variant="feature"
              />
            </div>
          </div>
        </Container>
      </Section>
      
      {/* Features Section */}
      <Section py="xl">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-900 mb-4">Key Features</h2>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
              Built with modern development practices in mind
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureTile
              title="Responsive Design"
              description="All components are fully responsive and work seamlessly across all device sizes, from mobile to desktop."
              icon={
                <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              }
              variant="icon"
            />
            
            <FeatureTile
              title="Accessibility First"
              description="Built with ARIA attributes, keyboard navigation, and screen reader support to ensure everyone can use your application."
              icon={
                <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              }
              variant="icon"
            />
            
            <FeatureTile
              title="TypeScript Support"
              description="Full TypeScript support with comprehensive type definitions for better developer experience and fewer runtime errors."
              icon={
                <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              }
              variant="icon"
            />
          </div>
        </Container>
      </Section>
      
      {/* Modal Demo */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Get Started"
        description="Welcome to our UI component library!"
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsModalOpen(false)}>
              Get Started
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <p>
            This is a demo of our Modal component. It includes accessibility features like:
          </p>
          <ul className="list-disc list-inside space-y-2 text-secondary-600">
            <li>Focus management and trap</li>
            <li>Keyboard navigation (ESC to close)</li>
            <li>Screen reader support with ARIA attributes</li>
            <li>Click outside to close functionality</li>
            <li>Customizable sizes and variants</li>
          </ul>
          <div className="pt-4">
            <Button onClick={() => setIsModalOpen(false)} className="w-full">
              Close Modal
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}