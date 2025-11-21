import Link from 'next/link'

export default function NotFound() {
  return (
    <div
      className="container"
      style={{
        padding: '4rem 0',
        textAlign: 'center',
        minHeight: '600px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div>
        <h1
          style={{
            fontSize: '3rem',
            fontWeight: 800,
            marginBottom: '1rem',
          }}
        >
          404
        </h1>
        <h2
          style={{
            fontSize: '1.75rem',
            fontWeight: 700,
            marginBottom: '1rem',
            color: 'var(--text-primary)',
          }}
        >
          Page Not Found
        </h2>
        <p
          style={{
            fontSize: '1.05rem',
            color: 'var(--text-secondary)',
            marginBottom: '2rem',
            maxWidth: '500px',
            margin: '0 auto 2rem',
            lineHeight: 1.6,
          }}
        >
          The page you're looking for doesn't exist or has been moved. Let's get
          you back on track.
        </p>
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Link href="/" className="btn-primary">
            Go Home
          </Link>
          <Link href="/games" className="btn-outline">
            Browse Games
          </Link>
        </div>
      </div>
    </div>
  )
}
