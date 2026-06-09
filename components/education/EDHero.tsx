'use client';
import { Button } from '../primitives/Button';
import { Eyebrow } from '../primitives/Eyebrow';

const IMG = '/images/home-division-edu.jpg';

export function EDHero({ onBriefing, onProgrammes }: { onBriefing?: () => void; onProgrammes?: () => void }) {
  return (
    <section style={{
      position: 'relative', width: '100%', height: '100vh', minHeight: '720px',
      overflow: 'hidden', background: 'var(--obsidian-1000)', display: 'flex', alignItems: 'flex-end',
    }}>
      <img src={IMG} alt="" aria-hidden
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.45) contrast(1.05) brightness(0.5)' }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(10,11,13,0.94) 0%, rgba(10,11,13,0.7) 35%, rgba(10,11,13,0.25) 65%, rgba(10,11,13,0.5) 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 30%, rgba(10,11,13,0.65) 100%)' }} />
      <div style={{ position: 'absolute', top: '120px', left: '48px', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}></div>
      <div style={{ position: 'absolute', top: '120px', right: '48px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>500+ PARTNERS · 8 COUNTRIES · IV PROGRAMMES</div>

      <div style={{ position: 'relative', maxWidth: '1440px', width: '100%', margin: '0 auto', padding: '0 clamp(24px, 5vw, 96px) clamp(64px, 8vw, 120px)' }}>
        <div style={{ animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 0.2s both' }}>
          <Eyebrow>Vol. I · MMXXVI · Education</Eyebrow>
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(64px, 9vw, 152px)', lineHeight: 0.92,
          letterSpacing: '-0.035em', color: 'var(--silk-100)', margin: '24px 0 0', maxWidth: '14ch',
          animation: 'asc-rise 1.4s var(--ease-out-cinema) 0.4s both',
        }}>Borderless<br />education.<br />Curated pathways.</h1>
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: '18px', lineHeight: 1.55, color: 'var(--silk-200)', marginTop: '40px', maxWidth: '56ch',
          animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 0.9s both',
        }}>
          A global education practice - five hundred university partners across eight countries, a foundation that begins in India and
          finishes anywhere, and four specialised programmes for students who already know what they are building toward.
        </p>
        <div className="asc-hero-btns" style={{ marginTop: '56px', display: 'flex', gap: '20px', flexWrap: 'wrap', animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 1.2s both' }}>
          <Button variant="primary" size="lg" onClick={onBriefing}>Request a Private Counselling</Button>
          <Button variant="secondary" size="lg" arrow={false} onClick={onProgrammes}>View the Programmes</Button>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '24px', left: 'clamp(20px, 4vw, 48px)', right: 'clamp(20px, 4vw, 48px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>
        <span>FRAME · 0001 / 2160 - 24 FPS</span><span>↓ SCROLL</span><span>EST · MMXX</span>
      </div>
    </section>
  );
}
