'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="container" style={{ padding: '4rem 0', textAlign: 'center', minHeight: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--error-color)' }}>
          Oops! Something went wrong
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
          We encountered an unexpected error. Please try again.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={() => reset()}>
            Try Again
          </button>
          <a href="/" className="btn-outline">
            Back to Home
          </a>
        </div>
      </div>
    </div>
  )
}
