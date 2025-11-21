# Echoes of Ember

A modern Next.js 13+ project bootstrapped with TypeScript, App Router, Tailwind CSS, and Framer Motion.

## 🚀 Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first styling with custom design tokens
- **Framer Motion** - Declarative animations
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 🎨 Design System

### Custom Color Palette

The project includes three custom color palettes defined in `src/app/globals.css`:

- **Ember** (`ember-50` through `ember-950`) - Warm, fiery tones for primary actions
- **Ash** (`ash-50` through `ash-950`) - Neutral grays for text and UI elements
- **Smoke** (`smoke-50` through `smoke-900`) - Alternative neutral palette

### Typography Tokens

Custom typography variables are available:

- Font sizes: `font-size-xs` through `font-size-6xl`
- Font weights: `font-weight-normal`, `font-weight-medium`, `font-weight-semibold`, `font-weight-bold`
- Line heights: `line-height-tight`, `line-height-normal`, `line-height-relaxed`, `line-height-loose`
- Letter spacing: `letter-spacing-tight`, `letter-spacing-normal`, `letter-spacing-wide`

### Spacing Tokens

Custom spacing scale from `spacing-xs` (4px) to `spacing-5xl` (128px).

## 📦 Project Structure

```
echoes-of-ember/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout with metadata & SEO
│   │   ├── page.tsx         # Home page
│   │   ├── globals.css      # Global styles & design tokens
│   │   └── favicon.ico      # Favicon
│   └── components/
│       └── hero.tsx         # Example component with Framer Motion
├── public/
│   └── site.webmanifest     # PWA manifest
├── .prettierrc              # Prettier configuration
├── .prettierignore          # Prettier ignore patterns
├── eslint.config.mjs        # ESLint configuration
├── tsconfig.json            # TypeScript configuration
├── next.config.ts           # Next.js configuration
└── package.json             # Dependencies & scripts
```

## 🛠️ Development

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, pnpm, or bun

### Installation

```bash
npm install
```

### Available Scripts

| Command             | Description                                    |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Start development server on http://localhost:3000 |
| `npm run build`     | Build production bundle                        |
| `npm run start`     | Start production server                        |
| `npm run lint`      | Run ESLint to check code quality               |
| `npm run format`    | Format code with Prettier                      |
| `npm run format:check` | Check if code is formatted correctly        |

### Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

4. Start editing `src/app/page.tsx` - the page auto-updates as you edit!

## 🎯 Key Features

### SEO & Metadata

The root layout (`src/app/layout.tsx`) includes:

- Comprehensive metadata (title, description, keywords)
- Open Graph tags for social sharing
- Twitter Card configuration
- Robots meta tags
- Favicon and web manifest
- Viewport configuration

### Font Loading

The project uses [Geist](https://vercel.com/font) fonts optimized with `next/font`:

- Geist Sans (variable: `--font-geist-sans`)
- Geist Mono (variable: `--font-geist-mono`)

Both fonts use the `display: swap` strategy for better performance.

### Tailwind CSS Custom Theme

Custom Tailwind classes are available via the `@theme inline` directive in `globals.css`:

```jsx
<div className="bg-ember-500 text-white">
  Primary action button
</div>
<p className="text-ash-700">
  Body text in ash gray
</p>
```

### Framer Motion

See `src/components/hero.tsx` for an example of Framer Motion usage:

```jsx
<motion.div
  initial="hidden"
  animate="visible"
  variants={motionVariants}
>
  Animated content
</motion.div>
```

## 📝 Code Style

### ESLint

ESLint is configured with Next.js recommended rules. Run linting with:

```bash
npm run lint
```

### Prettier

Code formatting is enforced with Prettier. Format your code with:

```bash
npm run format
```

Check formatting without making changes:

```bash
npm run format:check
```

## 🚢 Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to a Git repository
2. Import the repository into Vercel
3. Vercel will automatically detect Next.js and configure the build

For other deployment options, see the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Explore utility classes
- [Framer Motion Documentation](https://www.framer.com/motion/) - Master animations
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) - Deep dive into TypeScript

## 📄 License

This project is open source and available under the MIT License.
