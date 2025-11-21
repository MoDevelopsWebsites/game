export default function GamesLoading() {
  return (
    <>
      <section style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '2rem 0', marginBottom: '2rem' }}>
        <div className="container">
          <div style={{ height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '0.5rem', animation: 'pulse 2s ease-in-out infinite' }}></div>
        </div>
      </section>

      <section className="container" style={{ padding: '2rem 0 3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '3rem' }}>
          <aside style={{ background: 'white', borderRadius: '0.5rem', padding: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', height: 'fit-content' }}>
            <div style={{ height: '20px', background: '#e2e8f0', borderRadius: '0.25rem', marginBottom: '1rem', animation: 'pulse 2s ease-in-out infinite' }}></div>
            <div style={{ height: '200px', background: '#e2e8f0', borderRadius: '0.25rem', animation: 'pulse 2s ease-in-out infinite' }}></div>
          </aside>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                style={{
                  background: 'white',
                  borderRadius: '0.75rem',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                  overflow: 'hidden',
                  animation: 'pulse 2s ease-in-out infinite',
                }}
              >
                <div
                  style={{
                    aspectRatio: '16/10',
                    background: '#e2e8f0',
                  }}
                ></div>
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ height: '20px', background: '#e2e8f0', borderRadius: '0.25rem', marginBottom: '0.75rem' }}></div>
                  <div style={{ height: '15px', background: '#e2e8f0', borderRadius: '0.25rem', marginBottom: '1rem', width: '80%' }}></div>
                  <div style={{ height: '40px', background: '#e2e8f0', borderRadius: '0.25rem' }}></div>
                </div>
              </div>
            ))}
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
