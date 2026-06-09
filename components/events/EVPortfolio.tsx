'use client';
import { useRef, useEffect } from 'react';

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { setTimeout(() => el.classList.add('in'), delay); obs.disconnect(); } });
    }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

export function EVPortfolio() {
  const r0 = useReveal(); const r1 = useReveal(80); const r2 = useReveal(120); const r3 = useReveal(160);
  return (
    <section style={{ padding: 'clamp(96px, 12vw, 160px) clamp(32px, 6vw, 96px)', background: 'var(--obsidian-900)' }} id="portfolio">
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div ref={r0} className="io-reveal" style={{ marginBottom: '72px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '24px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brass-400)' }}>§ 04 · The Portfolio</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>Selected work · MMXIX–MMXXVI</span>
        </div>

        <div ref={r1} className="io-reveal" style={{ marginBottom: '72px' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-400)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ width: '28px', height: '1px', background: 'var(--silk-500)', display: 'inline-block' }} />Selected Occasions
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: '24px 0 0', maxWidth: '16ch' }}>
            Occasions that<br />left a<br /><em style={{ fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300 }}>permanent record.</em>
          </h2>
        </div>

        {/* Main mosaic row: large left + 2 stacked right */}
        <div ref={r2} className="io-reveal">
          <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '2px', background: 'var(--hairline-strong)', marginBottom: '2px' }}>
            <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', background: 'var(--obsidian-700)' }}>
              <img src="/images/ev-portfolio-1.jpg" alt="" loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.3) brightness(0.72) contrast(1.05)', transition: 'transform 600ms var(--ease-out-cinema)' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1.03)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1)')}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, rgba(10,10,10,0.88) 100%)' }} />
              <div style={{ position: 'absolute', top: '28px', left: '32px', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', color: 'var(--brass-400)', textTransform: 'uppercase' }}>· Plate I ·</div>
              <div style={{ position: 'absolute', bottom: '32px', left: '32px', right: '32px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '36px', color: 'var(--silk-100)', letterSpacing: '-0.01em', fontStyle: 'italic', lineHeight: 1.1 }}>Floral Architecture</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-400)', textTransform: 'uppercase', marginTop: '10px' }}>Wedding · New Delhi · MMXXV</div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '2px', background: 'var(--hairline-strong)' }}>
              {[
                { src: '/images/ev-portfolio-2.jpg', label: 'Grand Reception', sub: 'Anniversary · Mumbai · MMXXIV', plate: 'II' },
                { src: '/images/ev-portfolio-3.jpg', label: 'Evening Gala',    sub: 'Corporate · Dubai · MMXXV',   plate: 'III' },
              ].map(p => (
                <div key={p.plate} style={{ position: 'relative', overflow: 'hidden', background: 'var(--obsidian-700)' }}>
                  <img src={p.src} alt="" loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.35) brightness(0.7) contrast(1.05)', transition: 'transform 600ms var(--ease-out-cinema)' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1.04)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.transform = 'scale(1)')}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 45%, rgba(10,10,10,0.9) 100%)' }} />
                  <div style={{ position: 'absolute', top: '20px', left: '24px', fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.28em', color: 'var(--brass-400)', textTransform: 'uppercase' }}>· Plate {p.plate} ·</div>
                  <div style={{ position: 'absolute', bottom: '20px', left: '24px', right: '24px' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '22px', color: 'var(--silk-100)', letterSpacing: '-0.01em', fontStyle: 'italic' }}>{p.label}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.2em', color: 'var(--silk-400)', textTransform: 'uppercase', marginTop: '6px' }}>{p.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom strip — occasion type tiles */}
        <div ref={r3} className="io-reveal">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', background: 'var(--hairline-strong)' }}>
            {[
              { src: '/images/ev-wedding.jpg',     label: 'Weddings',              count: '82 occasions' },
              { src: '/images/ev-corporate.jpg',    label: 'Corporate & Galas',     count: '94 occasions' },
              { src: '/images/ev-anniversary.jpg',  label: 'Anniversaries',         count: '61 occasions' },
            ].map((t, i) => (
              <div key={i} style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden', background: 'var(--obsidian-700)' }}>
                <img src={t.src} alt="" loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.5) brightness(0.6) contrast(1.08)', transition: 'filter 400ms var(--ease-out-cinema)' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.filter = 'grayscale(0.1) brightness(0.75) contrast(1.05)')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.filter = 'grayscale(0.5) brightness(0.6) contrast(1.08)')}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(10,10,10,0.92) 100%)' }} />
                <div style={{ position: 'absolute', bottom: '20px', left: '24px', right: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '20px', color: 'var(--silk-100)', fontStyle: 'italic', letterSpacing: '-0.01em' }}>{t.label}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.22em', color: 'var(--brass-400)', textTransform: 'uppercase' }}>{t.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
