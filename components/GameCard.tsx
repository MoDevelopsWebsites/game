import Link from 'next/link'
import { Game } from '@/data/games'
import styles from './GameCard.module.css'

interface GameCardProps {
  game: Game
}

export default function GameCard({ game }: GameCardProps) {
  return (
    <Link href={`/games/${game.id}`}>
      <div className={`card ${styles.gameCard}`}>
        <div className={styles.imageContainer}>
          <img
            src={game.image}
            alt={game.title}
            className={styles.image}
          />
          {game.featured && (
            <span className={styles.badge}>Featured</span>
          )}
          {game.trending && (
            <span className={`${styles.badge} ${styles.trendingBadge}`}>
              🔥 Trending
            </span>
          )}
        </div>

        <div className={styles.content}>
          <h3 className={styles.title}>{game.title}</h3>

          <p className={styles.description}>{game.shortDescription}</p>

          <div className={styles.meta}>
            <div className={styles.rating}>
              <span className={styles.stars}>{'⭐'.repeat(Math.floor(game.rating))}</span>
              <span className={styles.ratingValue}>{game.rating}</span>
            </div>
            <span className={styles.reviews}>({game.reviews.toLocaleString()} reviews)</span>
          </div>

          <div className={styles.genres}>
            {game.genre.map((g, i) => (
              <span key={i} className={styles.genre}>{g}</span>
            ))}
          </div>

          <div className={styles.footer}>
            <span className={styles.price}>${game.price.toFixed(2)}</span>
            <span className="btn-primary" style={{ display: 'block', padding: '0.65rem 1rem', fontSize: '0.9rem', textAlign: 'center' }}>
              View Details
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
