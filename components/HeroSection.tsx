import styles from './HeroSection.module.css'

interface HeroSectionProps {
  title: string
  subtitle?: string
  backgroundImage?: string
  height?: 'small' | 'medium' | 'large'
}

export default function HeroSection({
  title,
  subtitle,
  backgroundImage,
  height = 'medium',
}: HeroSectionProps) {
  return (
    <section className={`${styles.hero} ${styles[height]}`}>
      {backgroundImage && (
        <div className={styles.background}>
          <img src={backgroundImage} alt="" />
          <div className={styles.overlay}></div>
        </div>
      )}
      <div className="container">
        <div className={styles.content}>
          <h1 className={styles.title}>{title}</h1>
          {subtitle && (
            <p className={styles.subtitle}>{subtitle}</p>
          )}
        </div>
      </div>
    </section>
  )
}
