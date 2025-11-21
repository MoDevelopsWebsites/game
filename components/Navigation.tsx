'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import styles from './Navigation.module.css'

export default function Navigation() {
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href

  return (
    <nav className={styles.navbar}>
      <div className="container">
        <div className={styles.navContent}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoIcon}>🎮</span>
            GameHub
          </Link>

          <div className={styles.navLinks}>
            <Link
              href="/"
              className={`${styles.navLink} ${isActive('/') ? styles.active : ''}`}
            >
              Home
            </Link>
            <Link
              href="/games"
              className={`${styles.navLink} ${isActive('/games') ? styles.active : ''}`}
            >
              Games
            </Link>
            <Link
              href="/"
              className={`${styles.navLink}`}
            >
              Community
            </Link>
          </div>

          <button className="btn-primary">
            Sign In
          </button>
        </div>
      </div>
    </nav>
  )
}
