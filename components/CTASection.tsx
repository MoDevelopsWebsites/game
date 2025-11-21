'use client'

import styles from './CTASection.module.css'

export default function CTASection() {
  const handleBrowseGames = () => {
    window.location.href = '/games'
  }

  const handleLearnMore = () => {
    // Could open a modal or navigate to info page
    console.log('Learn more clicked')
  }

  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Start Playing?</h2>
          <p className={styles.ctaText}>
            Join millions of gamers and discover your next favorite game today.
          </p>
          <div className={styles.ctaButtons}>
            <button className="btn-primary" onClick={handleBrowseGames}>
              Browse All Games
            </button>
            <button className="btn-outline" onClick={handleLearnMore}>
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
