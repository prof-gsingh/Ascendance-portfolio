'use client';

export function WCPhotographicInterlude() {
  return (
    <section style={{ position: 'relative', height: '560px', overflow: 'hidden', background: 'var(--obsidian-1000)' }}>
      <img
        src="/images/wc-interlude.jpg"
        alt=""
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.5) contrast(1.1) saturate(0.7)' }}
      />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(90deg, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.35) 50%, rgba(10,10,10,0.92) 100%)' }}/>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(10,10,10,0.6) 0%, transparent 30%, rgba(10,10,10,0.85) 100%)' }}/>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
        <div style={{ textAlign: 'center', padding: '0 32px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', color: 'var(--brass-400)', textTransform: 'uppercase', marginBottom: '18px' }}>· Quietness as method ·</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(32px, 4.5vw, 64px)', lineHeight: 1.15, color: 'var(--silk-100)', maxWidth: '22ch', margin: '0 auto', fontStyle: 'italic', letterSpacing: '-0.01em' }}>
            &ldquo;Quietly held.<br/>Carefully prescribed.&rdquo;
          </div>
          <div style={{ marginTop: '24px', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>- The Clinic, Vol. I</div>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '28px', left: '96px', right: '96px', display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase', pointerEvents: 'none' }}>
        <span>PLATE · IV</span>
        <span>The Examination Room</span>
      </div>
    </section>
  );
}
