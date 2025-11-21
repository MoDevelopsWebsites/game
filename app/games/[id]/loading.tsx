export default function GameDetailLoading() {
  return (
    <>
      <section
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '2rem 0',
          marginBottom: '2rem',
        }}
      >
        <div className="container">
          <div style={{ height: '80px', background: 'rgba(255,255,255,0.1)', borderRadius: '0.5rem', animation: 'pulse 2s ease-in-out infinite' }}></div>
        </div>
      </section>

      <section className="container" style={{ padding: '2rem 0 3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2.5rem' }}>
          <div>
            <div
              style={{
                aspectRatio: '16/9',
                background: '#e2e8f0',
                borderRadius: '0.5rem',
                marginBottom: '1rem',
                animation: 'pulse 2s ease-in-out infinite',
              }}
            ></div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '2rem' }}>
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    aspectRatio: '16/9',
                    background: '#e2e8f0',
                    borderRadius: '0.35rem',
                    animation: 'pulse 2s ease-in-out infinite',
                  }}
                ></div>
              ))}
            </div>
            <div style={{ height: '300px', background: '#e2e8f0', borderRadius: '0.25rem', animation: 'pulse 2s ease-in-out infinite' }}></div>
          </div>

          <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '1.75rem', height: 'fit-content' }}>
            <div style={{ height: '400px', background: '#e2e8f0', borderRadius: '0.25rem', animation: 'pulse 2s ease-in-out infinite' }}></div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </>
  )
}
