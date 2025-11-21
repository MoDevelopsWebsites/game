import styles from './NewsCard.module.css'

interface NewsCardProps {
  title: string
  excerpt: string
  image: string
  date: string
  category: string
}

export default function NewsCard({
  title,
  excerpt,
  image,
  date,
  category,
}: NewsCardProps) {
  return (
    <article className={`card ${styles.newsCard}`}>
      <div className={styles.imageContainer}>
        <img src={image} alt={title} className={styles.image} />
        <span className={styles.category}>{category}</span>
      </div>

      <div className={styles.content}>
        <p className={styles.date}>{new Date(date).toLocaleDateString()}</p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.excerpt}>{excerpt}</p>
        <a href="#" className={styles.readMore}>
          Read More →
        </a>
      </div>
    </article>
  )
}
