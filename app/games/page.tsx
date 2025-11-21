import { Suspense } from 'react'
import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import GameCard from '@/components/GameCard'
import { games } from '@/data/games'
import styles from './games-list.module.css'
import FilterSidebar from '@/components/FilterSidebar'

export const metadata: Metadata = {
  title: 'Browse Games - GameHub',
  description: 'Explore our complete collection of games. Filter by genre, rating, and platform.',
}

function GamesList() {
  return (
    <div className={styles.gamesContainer}>
      <div className={`grid ${styles.gamesGrid}`}>
        {games.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </div>
  )
}

export default function GamesPage() {
  return (
    <>
      <HeroSection
        title="Browse All Games"
        subtitle="Explore our complete collection of amazing games"
        height="small"
      />

      <section className={styles.gamesSection}>
        <div className="container">
          <div className={styles.gamesLayout}>
            <FilterSidebar />

            <Suspense fallback={<div className="loading">Loading games...</div>}>
              <GamesList />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  )
}
