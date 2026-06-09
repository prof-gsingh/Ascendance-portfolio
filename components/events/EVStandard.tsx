'use client';
import { useRef, useEffect } from 'react';

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { setTimeout(() => el.classList.add('in'), delay); obs.disconnect(); } });
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const STATS = [
  { num: '340',  unit: '+', label: 'Occasions composed across six categories' },
  { num: 'VII',  unit: '',  label: 'Years in practice since MMXIX' },
  { num: '12',   unit: '',  label: 'Cities across India, UAE, and the UK' },
  { num: 'VI',   unit: '',  label: 'Occasion categories under one practice' },
  { num: '100',  unit: '%', label: 'Fee-disclosed engagements. Always.' },
];

export function EVStandard() {
  const r0 = useReveal(); const r1 = useReveal(80);
  return (
    <section style={{ padding: 'clamp(72px, 8vw, 96px) clamp(32px, 6vw, 96px)', borderTop: '1px solid var(--hairline-strong)', borderBottom: '1px solid var(--hairline-strong)', background: 'var(--obsidian-1000)' }} id="standard">
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div ref={r0} className="io-reveal" style={{ marginBottom: '56px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '24px' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-400)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ width: '28px', height: '1px', background: 'var(--silk-500)', display: 'inline-block' }} />The Standard
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(36px, 4vw, 56px)', lineHeight: 1.05, color: 'var(--silk-100)', letterSpacing: '-0.02em', margin: '20px 0 0' }}>
              Every number, written down.
            </h2>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>Audited annually · Vol. I · MMXXVI</span>
        </div>
        <div ref={r1} className="io-reveal">
          <div className="wc-stat-strip" style={{ borderTop: '1px solid var(--hairline-strong)', borderBottom: '1px solid var(--hairline-strong)' }}>
            {STATS.map((s, i) => (
              <div className="wc-stat-cell" key={i}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '64px', lineHeight: 0.95, letterSpacing: '-0.02em', color: 'var(--silk-100)' }}>
                  {s.num}{s.unit && <span style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', letterSpacing: '0.18em', color: 'var(--brass-400)', marginLeft: '6px', verticalAlign: 'super', textTransform: 'uppercase' }}>{s.unit}</span>}
                </div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', color: 'var(--silk-300)', lineHeight: 1.5, maxWidth: '24ch' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
