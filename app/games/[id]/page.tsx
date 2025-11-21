'use client'

import { useState, Suspense } from 'react'
import { games } from '@/data/games'
import styles from './game-detail.module.css'

function GameGallery({ images }: { images: string[] }) {
  const [selectedImage, setSelectedImage] = useState(0)

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImage}>
        <img src={images[selectedImage]} alt="Game screenshot" />
      </div>
      <div className={styles.thumbnails}>
        {images.map((image, index) => (
          <button
            key={index}
            className={`${styles.thumbnail} ${selectedImage === index ? styles.active : ''}`}
            onClick={() => setSelectedImage(index)}
          >
            <img src={image} alt={`Screenshot ${index + 1}`} />
          </button>
        ))}
      </div>
    </div>
  )
}

function GameStats({ stats }: { stats: any }) {
  return (
    <div className={styles.statsGrid}>
      <div className={styles.stat}>
        <span className={styles.statLabel}>Players Online</span>
        <span className={styles.statValue}>{stats.playersOnline.toLocaleString()}</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.statLabel}>Total Players</span>
        <span className={styles.statValue}>{stats.totalPlayers.toLocaleString()}</span>
      </div>
      <div className={styles.stat}>
        <span className={styles.statLabel}>Average Playtime</span>
        <span className={styles.statValue}>{stats.averagePlaytime}</span>
      </div>
    </div>
  )
}

export default function GameDetailPage(props: any) {
  const { id } = props.params as { id: string }
  const game = games.find((g) => g.id === id)

  if (!game) {
    return (
      <div className={styles.errorContainer}>
        <div className="container">
          <h1>Game Not Found</h1>
          <p>Sorry, we couldn't find the game you're looking for.</p>
          <a href="/games" className="btn-primary">
            Back to Games
          </a>
        </div>
      </div>
    )
  }

  return (
    <>
      <section className={styles.heroDetail}>
        <div className="container">
          <div className={styles.heroBreadcrumb}>
            <a href="/games">Games</a> / <span>{game.title}</span>
          </div>
          <h1 className={styles.heroTitle}>{game.title}</h1>
        </div>
      </section>

      <section className={styles.detailSection}>
        <div className="container">
          <div className={styles.detailLayout}>
            <div className={styles.mainContent}>
              <Suspense fallback={<div className="loading">Loading gallery...</div>}>
                <GameGallery images={game.mediaGallery} />
              </Suspense>

              <div className={styles.descriptionSection}>
                <h2>About This Game</h2>
                <p>{game.description}</p>

                <h3>Key Features</h3>
                <ul className={styles.features}>
                  <li>Immersive gameplay experience</li>
                  <li>Multiplayer support with friends</li>
                  <li>Regular content updates</li>
                  <li>Cross-platform compatibility</li>
                  <li>Extensive customization options</li>
                </ul>

                <h3>System Requirements</h3>
                <div className={styles.requirements}>
                  <div className={styles.requirementGroup}>
                    <h4>Minimum</h4>
                    <ul>
                      <li>OS: Windows 10 64-bit / macOS 10.14+</li>
                      <li>Processor: Intel i5 / AMD Ryzen 5</li>
                      <li>Memory: 8 GB RAM</li>
                      <li>Graphics: GTX 960 / RX 480</li>
                      <li>Storage: 60 GB SSD</li>
                    </ul>
                  </div>
                  <div className={styles.requirementGroup}>
                    <h4>Recommended</h4>
                    <ul>
                      <li>OS: Windows 10/11 64-bit / macOS 11+</li>
                      <li>Processor: Intel i7 / AMD Ryzen 7</li>
                      <li>Memory: 16 GB RAM</li>
                      <li>Graphics: RTX 2080 / RX 5700 XT</li>
                      <li>Storage: 60 GB SSD (NVMe)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <aside className={styles.sidebar}>
              <div className={styles.infoCard}>
                <div className={styles.priceSection}>
                  <p className={styles.label}>Price</p>
                  <p className={styles.price}>${game.price.toFixed(2)}</p>
                  <button className="btn-primary" style={{ width: '100%' }}>
                    Add to Cart
                  </button>
                  <button className="btn-outline" style={{ width: '100%', marginTop: '0.75rem' }}>
                    Wishlist
                  </button>
                </div>

                <div className={styles.ratingSection}>
                  <p className={styles.label}>Rating</p>
                  <div className={styles.ratingDisplay}>
                    <span className={styles.stars}>{'⭐'.repeat(Math.floor(game.rating))}</span>
                    <span className={styles.ratingValue}>{game.rating}/5</span>
                  </div>
                  <p className={styles.reviewCount}>{game.reviews.toLocaleString()} reviews</p>
                </div>

                <div className={styles.infoGrid}>
                  <div className={styles.infoItem}>
                    <p className={styles.label}>Developer</p>
                    <p className={styles.value}>{game.developer}</p>
                  </div>
                  <div className={styles.infoItem}>
                    <p className={styles.label}>Release Date</p>
                    <p className={styles.value}>
                      {new Date(game.releaseDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className={styles.infoItem}>
                    <p className={styles.label}>Platforms</p>
                    <p className={styles.value}>{game.platforms.join(', ')}</p>
                  </div>
                  <div className={styles.infoItem}>
                    <p className={styles.label}>Genres</p>
                    <p className={styles.value}>{game.genre.join(', ')}</p>
                  </div>
                </div>

                <Suspense fallback={<div className="loading">Loading stats...</div>}>
                  <div className={styles.statsSection}>
                    <h3>Game Stats</h3>
                    <GameStats stats={game.stats} />
                  </div>
                </Suspense>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.relatedSection}>
        <div className="container">
          <h2>You Might Also Like</h2>
          <div className={`grid ${styles.relatedGrid}`}>
            {games
              .filter((g) => g.genre.some((genre) => game.genre.includes(genre)) && g.id !== game.id)
              .slice(0, 3)
              .map((relatedGame) => (
                <a key={relatedGame.id} href={`/games/${relatedGame.id}`} className="card">
                  <div className={styles.relatedCard}>
                    <img src={relatedGame.image} alt={relatedGame.title} />
                    <h4>{relatedGame.title}</h4>
                    <p>${relatedGame.price.toFixed(2)}</p>
                  </div>
                </a>
              ))}
          </div>
        </div>
      </section>
    </>
  )
}
