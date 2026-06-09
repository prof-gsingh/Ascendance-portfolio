'use client';
import { Button } from '../primitives/Button';
import { Eyebrow } from '../primitives/Eyebrow';

const IMG = '/images/home-hero-poster.jpg';

export function HomeHero({ onBriefing, onDivisions }: { onBriefing?: () => void; onDivisions?: () => void }) {
  return (
    <section style={{
      position: 'relative', width: '100%', height: '100vh', minHeight: '720px',
      overflow: 'hidden', background: 'var(--obsidian-1000)', display: 'flex', alignItems: 'flex-end',
    }}>
      <img src={IMG} alt="" aria-hidden
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.55) contrast(1.05) brightness(0.55)' }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(10,11,13,0.92) 0%, rgba(10,11,13,0.7) 35%, rgba(10,11,13,0.25) 65%, rgba(10,11,13,0.5) 100%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 30%, rgba(10,11,13,0.65) 100%)', pointerEvents: 'none' }} />

      <div style={{ position: 'absolute', top: '120px', left: '48px', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>
      </div>
      <div style={{ position: 'absolute', top: '120px', right: '48px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>
      </div>

      <div style={{ position: 'relative', maxWidth: '1440px', width: '100%', margin: '0 auto', padding: '0 clamp(24px, 5vw, 96px) clamp(64px, 8vw, 120px)' }}>
        <div style={{ animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 0.2s both' }}>
          <Eyebrow>Vol. I · MMXXVI</Eyebrow>
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 300,
          fontSize: 'clamp(64px, 9.5vw, 160px)', lineHeight: 0.92,
          letterSpacing: '-0.035em', color: 'var(--silk-100)', margin: '24px 0 0', maxWidth: '14ch',
          animation: 'asc-rise 1.4s var(--ease-out-cinema) 0.4s both',
        }}>
          Capital.<br />Held with<br />discipline.
        </h1>
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: '18px', lineHeight: 1.55,
          color: 'var(--silk-200)', marginTop: '40px', maxWidth: '52ch',
          animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 0.9s both',
        }}>
          A vertically-integrated platform for capital - real estate, wealth, education, advisory, clearance.
          Operated quietly across five jurisdictions, under one signature.
        </p>
        <div className="asc-hero-btns" style={{ marginTop: '56px', display: 'flex', gap: '20px', flexWrap: 'wrap', animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 1.2s both' }}>
          <Button variant="primary" size="lg" onClick={onBriefing}>Request a Private Briefing</Button>
          <Button variant="secondary" size="lg" arrow={false} onClick={onDivisions}>View the Divisions</Button>
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: '24px', left: 'clamp(20px, 4vw, 48px)', right: 'clamp(20px, 4vw, 48px)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase',
      }}>
        <span>IND · ARE · GBR · SGP · USA</span>
        <span style={{ color: 'var(--brass-400)' }}>● ASCENDANCE GROUP</span>
        <span>Scroll to enter</span>
      </div>
    </section>
  );
}
