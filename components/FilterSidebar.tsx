'use client'

import { games } from '@/data/games'
import styles from './FilterSidebar.module.css'

export default function FilterSidebar() {
  const genres = Array.from(new Set(games.flatMap((g) => g.genre)))
  const platforms = Array.from(new Set(games.flatMap((g) => g.platforms)))

  const handleApplyFilters = () => {
    // Filter logic would go here
    console.log('Filters applied')
  }

  return (
    <aside className={styles.sidebar}>
      <div className={styles.filterSection}>
        <h3>Filters</h3>

        <div className={styles.filterGroup}>
          <h4>Genre</h4>
          <div className={styles.checkboxGroup}>
            {genres.map((genre) => (
              <label key={genre} className={styles.checkbox}>
                <input type="checkbox" defaultChecked />
                <span>{genre}</span>
              </label>
            ))}
          </div>
        </div>

        <div className={styles.filterGroup}>
          <h4>Platform</h4>
          <div className={styles.checkboxGroup}>
            {platforms.map((platform) => (
              <label key={platform} className={styles.checkbox}>
                <input type="checkbox" defaultChecked />
                <span>{platform}</span>
              </label>
            ))}
          </div>
        </div>

        <div className={styles.filterGroup}>
          <h4>Price Range</h4>
          <input
            type="range"
            min="0"
            max="100"
            defaultValue="100"
            className={styles.slider}
          />
          <p className={styles.sliderValue}>Up to $100</p>
        </div>

        <div className={styles.filterGroup}>
          <h4>Rating</h4>
          <div className={styles.ratingFilter}>
            {[5, 4, 3, 2, 1].map((rating) => (
              <label key={rating} className={styles.checkbox}>
                <input type="checkbox" />
                <span>{rating} stars & up</span>
              </label>
            ))}
          </div>
        </div>

        <button className="btn-primary" style={{ width: '100%' }} onClick={handleApplyFilters}>
          Apply Filters
        </button>
      </div>
    </aside>
  )
}
