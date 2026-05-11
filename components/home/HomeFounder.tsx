'use client';
import { Reveal } from '../primitives/Reveal';
import { Eyebrow } from '../primitives/Eyebrow';

export function HomeFounder() {
  return (
    <section style={{ background: 'var(--obsidian-1000)', padding: '160px 48px', borderTop: '1px solid var(--hairline)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '96px', alignItems: 'start' }}>
        <Reveal>
          <div style={{
            position: 'relative', width: '100%', aspectRatio: '4 / 5',
            background: 'linear-gradient(135deg, #0A0B0D 0%, #1D2128 100%)',
            overflow: 'hidden', boxShadow: 'var(--shadow-inset-hairline), var(--shadow-3)',
            border: '1px solid var(--hairline-strong)',
          }}>
            <img src="/images/home-founder.jpg"
              alt="Founder portrait (placeholder)"
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%) contrast(1.1) brightness(0.7)' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,11,13,0) 0%, rgba(10,11,13,0.5) 100%)' }} />
            <div style={{
              position: 'absolute', bottom: 16, left: 20, right: 20,
              display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
              fontFamily: 'var(--font-mono)', fontSize: '9.5px', letterSpacing: '0.22em', color: 'var(--silk-300)', textTransform: 'uppercase',
            }}>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <Eyebrow>The Founder</Eyebrow>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(48px, 5.5vw, 72px)',
            lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)', margin: '24px 0 48px', maxWidth: '14ch',
          }}>Why Ascendance<br />was built.</h2>
          <div style={{ fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: 1.85, color: 'var(--silk-200)', maxWidth: '54ch', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <p style={{ margin: 0, color: 'var(--silk-200)' }}>
              I watched too many high-net-worth families lose more to fragmentation, mistiming, and unaccountable advisors than they ever lost to markets.
            </p>
            <p style={{ margin: 0, color: 'var(--silk-200)' }}>
              They had a broker, a wealth manager, a tax counsel, an education consultant for the children, a lawyer for the title disputes - and not one of them could see the whole picture.
            </p>
            <p style={{ margin: 0, color: 'var(--silk-200)' }}>
              Ascendance was built to be the one accountable signature across all of it. Real estate. Wealth. Education. Across five jurisdictions. Quietly. Carefully. Once.
            </p>
          </div>
          <div style={{
            marginTop: '56px', paddingTop: '24px', borderTop: '1px solid var(--hairline-strong)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          }}>
            <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '32px', fontWeight: 400, color: 'var(--brass-300)', letterSpacing: '-0.02em' }}>- Tarvinder Singh</span>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-500)' }}>Founder · Ascendance Group</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
