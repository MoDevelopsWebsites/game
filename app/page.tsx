import { Suspense } from 'react'
import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import GameCard from '@/components/GameCard'
import NewsCard from '@/components/NewsCard'
import CTASection from '@/components/CTASection'
import { games } from '@/data/games'
import styles from './home.module.css'

export const metadata: Metadata = {
  title: 'GameHub - Discover Amazing Games',
  description: 'Explore trending games, featured releases, and connect with the gaming community.',
}

function FeaturedSection() {
  const featured = games.filter((g) => g.featured)

  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className="section-title">Featured Games</h2>
        <div className={`grid ${styles.featuredGrid}`}>
          {featured.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TrendingSection() {
  const trending = games.filter((g) => g.trending)

  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className="section-title">🔥 Trending Now</h2>
        <div className={`grid ${styles.trendingGrid}`}>
          {trending.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CommunitySection() {
  const communityNews = [
    {
      id: '1',
      title: 'GameHub Announces New League Season',
      excerpt: 'Join thousands of players in our brand new competitive season with exciting rewards and tournaments.',
      image: 'https://images.unsplash.com/photo-1542751371-69f46f81ab26?w=400&h=300&fit=crop',
      date: '2024-01-15',
      category: 'Events',
    },
    {
      id: '2',
      title: 'Top Streamer Tournament - Prize Pool $1M',
      excerpt: 'Watch the best gamers compete for the largest prize pool in gaming history.',
      image: 'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=400&h=300&fit=crop',
      date: '2024-01-12',
      category: 'Tournament',
    },
    {
      id: '3',
      title: 'Community Spotlight: Player Interviews',
      excerpt: 'Meet the passionate community members who make GameHub special.',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c006ae38?w=400&h=300&fit=crop',
      date: '2024-01-10',
      category: 'Community',
    },
  ]

  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className="section-title">Community & News</h2>
        <div className={`grid ${styles.newsGrid}`}>
          {communityNews.map((item) => (
            <NewsCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <HeroSection
        title="Welcome to GameHub"
        subtitle="Discover, play, and connect with the gaming community"
        backgroundImage="https://images.unsplash.com/photo-1538481143235-5d630a5a7be0?w=1200&h=600&fit=crop"
        height="large"
      />

      <Suspense fallback={<div className="loading">Loading featured games...</div>}>
        <FeaturedSection />
      </Suspense>

      <Suspense fallback={<div className="loading">Loading trending games...</div>}>
        <TrendingSection />
      </Suspense>

      <Suspense fallback={<div className="loading">Loading news...</div>}>
        <CommunitySection />
      </Suspense>

      <CTASection />
    </>
  )
}
