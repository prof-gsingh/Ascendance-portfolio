'use client';
import { CountUp } from '../primitives/CountUp';

const STATS = [
  { num: '5',    label: 'Jurisdictions',      sub: 'Active operational ground' },
  { num: '18',   label: 'Practices',          sub: 'Under one signature' },
  { num: 'XII',  label: 'Cities',             sub: 'In active real-estate operation' },
  { num: '500+', label: 'University Partners', sub: 'Education network' },
  { num: '100%', label: 'In-house counsel',   sub: 'No outsourced accountability' },
];

export function HomeStatStrip() {
  return (
    <section style={{ background: '#0F0F0F', borderTop: '1px solid var(--hairline)', borderBottom: '1px solid var(--hairline)', padding: '0 48px' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div style={{
          padding: '12px 0', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em',
          color: 'var(--silk-500)', textTransform: 'uppercase', display: 'flex', justifyContent: 'space-between',
          borderBottom: '1px solid var(--hairline)',
        }}>
          <span>The Standard · Vol. I · MMXXVI</span>
          <span style={{ color: 'var(--silk-600)' }}>Figures illustrative until verified</span>
        </div>
        <div className="wc-stat-strip" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>
          {STATS.map((s, i) => (
            <div key={s.label} style={{
              padding: '64px 32px', textAlign: 'left',
              borderRight: i < STATS.length - 1 ? '1px solid var(--hairline)' : 'none',
              display: 'flex', flexDirection: 'column', gap: '16px',
            }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(56px,6vw,88px)', lineHeight: 0.95, letterSpacing: '-0.04em', color: 'var(--brass-300)' }}>
                <CountUp value={s.num} />
              </div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-100)', marginTop: '8px' }}>{s.label}</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'var(--silk-400)', lineHeight: 1.6 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
