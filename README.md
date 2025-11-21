# GameHub - Game Showcase Platform

A modern, responsive Next.js application built with TypeScript and CSS modules for discovering and browsing games. Features a home page with featured and trending games, a comprehensive games listing page with filtering, and detailed game pages with media galleries and statistics.

## ✨ Features

- **Responsive Design**: Mobile-first approach with breakpoints for all screen sizes
- **Multiple Page Layouts**:
  - Home page with featured hero, trending games, community news, and CTA
  - Games listing page with sidebar filters and responsive grid
  - Game detail page with media gallery, specs, and related games
- **Sticky Navigation**: Persistent header with active route highlighting
- **Component-Based Architecture**: Reusable, maintainable components with CSS modules
- **Loading States**: Skeleton loaders for better UX
- **Error Handling**: Custom error and 404 pages
- **Metadata & SEO**: Proper page titles and descriptions
- **Placeholder Data**: Sample game data with realistic information

## 📁 Project Structure

```
├── app/                           # Next.js App Router
│   ├── layout.tsx                 # Root layout with Navigation & Footer
│   ├── page.tsx                   # Home page
│   ├── globals.css                # Global styles and utilities
│   ├── home.module.css            # Home page styles
│   ├── error.tsx                  # Global error boundary
│   ├── loading.tsx                # Global loading component
│   ├── not-found.tsx              # 404 page
│   └── games/
│       ├── page.tsx               # Games listing page
│       ├── games-list.module.css  # Games page styles
│       ├── loading.tsx            # Games page loading state
│       └── [id]/
│           ├── page.tsx           # Game detail page
│           ├── game-detail.module.css
│           └── loading.tsx        # Game detail loading state
├── components/                    # Reusable components
│   ├── Navigation.tsx             # Sticky header with navigation
│   ├── Navigation.module.css
│   ├── Footer.tsx                 # Footer with links
│   ├── Footer.module.css
│   ├── HeroSection.tsx            # Configurable hero banner
│   ├── HeroSection.module.css
│   ├── GameCard.tsx               # Game listing card
│   ├── GameCard.module.css
│   ├── NewsCard.tsx               # News/blog card
│   ├── NewsCard.module.css
│   ├── CTASection.tsx             # Call-to-action section
│   ├── CTASection.module.css
│   ├── FilterSidebar.tsx          # Games filter sidebar
│   └── FilterSidebar.module.css
├── data/
│   └── games.ts                   # Placeholder game data
├── package.json
├── tsconfig.json
├── next.config.js
└── .eslintrc.json
```

## 🎨 Design System

### Color Palette
- **Primary**: `#6366f1` (Indigo)
- **Secondary**: `#ec4899` (Pink)
- **Dark**: `#0f172a` (Slate)
- **Light**: `#f8fafc` (Light Slate)
- **Text Primary**: `#1e293b`
- **Text Secondary**: `#64748b`

### Typography
- Font Family: System fonts (`-apple-system, BlinkMacSystemFont, 'Segoe UI', etc.`)
- Responsive font sizes from `0.75rem` to `3.5rem`
- Font weights: 300 (light), 500 (medium), 600 (semibold), 700 (bold), 800 (extra bold)

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 📱 Responsive Grid Layouts

### Home Page
- **Featured Games**: 2 columns on desktop, 1 on mobile
- **Trending Games**: 3 columns on desktop, 2 on tablet, 1 on mobile
- **News Section**: 3 columns on desktop, 2 on tablet, 1 on mobile

### Games Listing Page
- **Grid**: 2 columns on desktop, 1-2 on tablet/mobile
- **Sidebar**: Sticky on desktop, repositioned on tablet/mobile
- **Filters**: Genre, platform, price range, rating

### Game Detail Page
- **Layout**: 2-column (content + sidebar) on desktop, stacked on mobile
- **Sidebar**: Sticky on desktop with pricing and stats
- **Media Gallery**: Full-width main image with thumbnail carousel
- **Related Games**: 3 columns on desktop, responsive on smaller screens

## 🎮 Sample Data

The application includes 6 sample games with:
- Complete metadata (title, description, genre, rating, price)
- Platform information (PC, PlayStation, Xbox, Nintendo Switch, iOS)
- Media gallery (3 images per game)
- Live player statistics
- Developer information
- Release dates

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser to http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

## 📋 Pages Overview

### Home Page (`/`)
- Hero section with background image
- Featured games section (2 highlighted games)
- Trending games section (3 trending titles)
- Community & news section with 3 featured stories
- Call-to-action button to browse games
- Loading states with Suspense

### Games Listing Page (`/games`)
- Comprehensive game catalog (all 6 sample games)
- Interactive filter sidebar:
  - Filter by genre
  - Filter by platform
  - Price range slider
  - Rating filter
- Responsive grid layout (2 columns desktop, 1 mobile)
- Game cards with quick info and pricing

### Game Detail Page (`/games/[id]`)
- Breadcrumb navigation
- Large hero section with game title
- Media gallery with:
  - Main display image (16:9 aspect)
  - Thumbnail carousel (3 images)
  - Click to select thumbnails
- Game information sidebar:
  - Price and add to cart button
  - Rating and reviews
  - Developer, release date, platforms, genres
  - Live player statistics
- Detailed description and key features
- System requirements (minimum & recommended)
- Related games section (based on shared genres)
- Error handling for missing games

## 🎯 Features Implementation

### Navigation & Routing
- Sticky navigation with logo and active route highlighting
- Clean URL structure (`/`, `/games`, `/games/[id]`)
- Proper Next.js Link components for client-side navigation

### Responsive Design
- Mobile-first CSS approach
- CSS Grid for layouts
- Flexbox for component alignment
- Media queries at: 480px, 640px, 768px, 1024px
- No layout shift on desktop-to-mobile transitions

### Loading States
- Skeleton loaders for pages
- Suspense boundaries around async sections
- Smooth fade-in animations

### Error Handling
- Custom error boundary page
- 404 page with helpful navigation
- Console error logging

### Accessibility
- Semantic HTML elements
- Proper heading hierarchy
- Alt text for images
- Color contrast compliance
- Keyboard navigation support

## 💅 Styling Approach

- **CSS Modules**: Component-scoped styles to prevent conflicts
- **Global Styles**: Shared colors, typography, and utility classes in `globals.css`
- **Utility Classes**: Common classes like `.container`, `.grid`, `.btn-primary`, etc.
- **Animations**: Smooth transitions and fade-in effects
- **Dark Mode Ready**: CSS custom properties for easy theming

## 📊 Lighthouse Considerations

The application is optimized for:
- ✅ Mobile responsiveness (no major layout shifts)
- ✅ Fast load times (optimized images and code splitting)
- ✅ Accessibility compliance
- ✅ SEO best practices (metadata, semantic HTML)
- ✅ Core Web Vitals (CLS, FID, LCP)

## 🔧 Development

### Add a New Game
Edit `/data/games.ts` and add to the `games` array:

```typescript
{
  id: '7',
  title: 'New Game Title',
  shortDescription: 'Short description',
  description: 'Full description',
  genre: ['Genre1', 'Genre2'],
  rating: 4.5,
  reviews: 1000,
  price: 39.99,
  image: 'image-url',
  featured: true,
  trending: false,
  releaseDate: '2024-01-01',
  developer: 'Developer Name',
  platforms: ['PC', 'PlayStation 5'],
  mediaGallery: ['url1', 'url2', 'url3'],
  stats: {
    playersOnline: 10000,
    totalPlayers: 500000,
    averagePlaytime: '30 hours',
  }
}
```

### Add a New Component
1. Create component file: `/components/ComponentName.tsx`
2. Create styles file: `/components/ComponentName.module.css`
3. Import and use in pages or other components

### Customize Colors
Edit the CSS custom properties in `app/globals.css`:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #ec4899;
  /* ... etc */
}
```

## 📝 Notes

- Images use Unsplash API for placeholder images
- Game data is hardcoded in `/data/games.ts` (can be replaced with API calls)
- Filters on the games page are UI-only (no backend filtering logic implemented)
- The application uses Client Components only where interactivity is needed (buttons, filters)

## 🎓 Learning Resources

This project demonstrates:
- Next.js 15 App Router patterns
- Server and Client Components
- CSS Modules for styling
- Responsive design with CSS Grid
- Loading states and error boundaries
- TypeScript for type safety
- Component composition and reusability

## 📄 License

This is a sample project for educational purposes.
