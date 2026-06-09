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
      {/* Background */}
      <img src={IMG} alt="" aria-hidden style={{
        position: 'absolute', inset: '-4% 0', width: '100%', height: '108%',
        objectFit: 'cover', objectPosition: 'center',
        filter: 'saturate(0.45) contrast(1.12) brightness(0.4)',
      }} />

      {/* Overlay L1 — left-to-right */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background:
          'linear-gradient(to right,' +
          '  rgba(10,11,13,0.98) 0%,' +
          '  rgba(10,11,13,0.94) 18%,' +
          '  rgba(10,11,13,0.82) 36%,' +
          '  rgba(10,11,13,0.52) 58%,' +
          '  rgba(10,11,13,0.20) 80%,' +
          '  rgba(10,11,13,0.07) 100%)',
      }} />

      {/* Overlay L2 — top-down */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'linear-gradient(to bottom, rgba(10,11,13,0.82) 0%, rgba(10,11,13,0.38) 15%, transparent 28%)',
      }} />

      {/* Overlay L3 — bottom-up */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'linear-gradient(to top, rgba(10,11,13,0.98) 0%, rgba(10,11,13,0.65) 22%, transparent 48%)',
      }} />

      {/* Overlay L4 — subtle brass left accent */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 8% 78%, rgba(212,185,126,0.08) 0%, transparent 48%)',
      }} />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: '1440px', width: '100%', margin: '0 auto', padding: '0 clamp(24px, 5vw, 96px) clamp(64px, 8vw, 120px)' }}>
        <div style={{ animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 0.2s both' }}>
          <Eyebrow>Vol. I · MMXXVI</Eyebrow>
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 300,
          fontSize: 'clamp(64px, 9.5vw, 160px)', lineHeight: 0.92,
          letterSpacing: '-0.035em', color: 'var(--silk-100)', margin: '24px 0 0', maxWidth: '14ch',
          animation: 'asc-rise 1.4s var(--ease-out-cinema) 0.4s both',
          textShadow: '0 2px 64px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.8)',
        }}>
          Capital.<br />Held with<br />
          <em style={{
            fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300,
            textShadow: '0 0 48px rgba(212,185,126,0.32), 0 2px 64px rgba(0,0,0,0.95)',
          }}>discipline.</em>
        </h1>
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: 'clamp(14px, 1.1vw, 17px)', lineHeight: 1.65,
          color: 'var(--silk-200)', marginTop: '36px', maxWidth: '50ch',
          animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 0.9s both',
          textShadow: '0 1px 24px rgba(0,0,0,0.8)',
        }}>
          A vertically-integrated platform for capital — real estate, wealth,
          education, advisory, clearance.
          Operated quietly across five jurisdictions, under one signature.
        </p>
        <div className="asc-hero-btns" style={{
          marginTop: '52px', display: 'flex', gap: '20px', flexWrap: 'wrap',
          animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 1.2s both',
        }}>
          <Button variant="primary" size="lg" onClick={onBriefing}>Request a Private Briefing</Button>
          <Button variant="secondary" size="lg" arrow={false} onClick={onDivisions}>View the Divisions</Button>
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: '24px', left: 'clamp(20px, 4vw, 48px)', right: 'clamp(20px, 4vw, 48px)',
        zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-600)', textTransform: 'uppercase',
      }}>
        <span>IND · ARE · GBR · SGP · USA</span>
        <span style={{ color: 'var(--brass-500)' }}>● ASCENDANCE GROUP</span>
        <span>↓ SCROLL</span>
      </div>
    </section>
  );
}
