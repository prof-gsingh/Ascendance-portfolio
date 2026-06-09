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
      {/* Background — darkened outdoor campus image */}
      <img src={IMG} alt="" aria-hidden style={{
        position: 'absolute', inset: '-4% 0', width: '100%', height: '108%',
        objectFit: 'cover', objectPosition: 'center 40%',
        filter: 'saturate(0.3) contrast(1.12) brightness(0.38)',
      }} />

      {/* Overlay L1 — left-to-right */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background:
          'linear-gradient(to right,' +
          '  rgba(10,11,13,0.97) 0%,' +
          '  rgba(10,11,13,0.93) 18%,' +
          '  rgba(10,11,13,0.80) 36%,' +
          '  rgba(10,11,13,0.50) 58%,' +
          '  rgba(10,11,13,0.18) 80%,' +
          '  rgba(10,11,13,0.06) 100%)',
      }} />

      {/* Overlay L2 — top-down */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'linear-gradient(to bottom, rgba(10,11,13,0.88) 0%, rgba(10,11,13,0.42) 16%, transparent 30%)',
      }} />

      {/* Overlay L3 — bottom-up */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'linear-gradient(to top, rgba(10,11,13,0.98) 0%, rgba(10,11,13,0.65) 20%, transparent 46%)',
      }} />

      {/* Overlay L4 — subtle brass left glow */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 6% 85%, rgba(212,185,126,0.07) 0%, transparent 45%)',
      }} />

      {/* Top meta — left */}
      <div style={{
        position: 'absolute', top: 'clamp(90px, 9vw, 120px)', left: 'clamp(20px, 4vw, 48px)',
        zIndex: 3, fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em',
        color: 'var(--silk-500)', textTransform: 'uppercase',
      }}>
        Division III · MMXX · Ascendance Education
      </div>
      <div className="asc-hero-meta-top-right" style={{
        position: 'absolute', top: 'clamp(90px, 9vw, 120px)', right: 'clamp(20px, 4vw, 48px)',
        zIndex: 3, textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '10px',
        letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase',
      }}>
        500+ Partners · 8 Countries · IV Programmes
      </div>

      {/* Hero content */}
      <div style={{
        position: 'relative', zIndex: 3, maxWidth: '1440px', width: '100%',
        margin: '0 auto', padding: '0 clamp(24px, 5vw, 96px) clamp(64px, 8vw, 120px)',
      }}>
        <div style={{ animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 0.2s both' }}>
          <Eyebrow>Vol. I · MMXXVI · Education</Eyebrow>
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 300,
          fontSize: 'clamp(60px, 9vw, 148px)', lineHeight: 0.92,
          letterSpacing: '-0.035em', color: 'var(--silk-100)',
          margin: '24px 0 0', maxWidth: '14ch',
          animation: 'asc-rise 1.4s var(--ease-out-cinema) 0.4s both',
          textShadow: '0 2px 64px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.85)',
        }}>
          Borderless<br />
          <em style={{
            fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300,
            textShadow: '0 0 48px rgba(212,185,126,0.3), 0 2px 64px rgba(0,0,0,0.95)',
          }}>education.</em><br />
          Curated pathways.
        </h1>

        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: 'clamp(14px, 1.1vw, 17px)', lineHeight: 1.65,
          color: 'var(--silk-200)', marginTop: '36px', maxWidth: '50ch',
          animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 0.9s both',
          textShadow: '0 1px 24px rgba(0,0,0,0.8)',
        }}>
          Five hundred university partners across eight countries.
          A foundation that begins in India and finishes anywhere.
          Four specialised programmes for students who already know
          what they are building toward.
        </p>

        <div className="asc-hero-btns" style={{
          marginTop: '52px', display: 'flex', gap: '20px', flexWrap: 'wrap',
          animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 1.2s both',
        }}>
          <Button variant="primary" size="lg" onClick={onBriefing}>Request a Private Counselling</Button>
          <Button variant="secondary" size="lg" arrow={false} onClick={onProgrammes}>View the Programmes</Button>
        </div>
      </div>

      {/* Meta strip bottom */}
      <div style={{
        position: 'absolute', bottom: '24px',
        left: 'clamp(20px, 4vw, 48px)', right: 'clamp(20px, 4vw, 48px)',
        zIndex: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em',
        color: 'var(--silk-600)', textTransform: 'uppercase',
      }}>
        <span>IND · GBR · SGP · USA · AUS</span>
        <span style={{ color: 'var(--brass-500)' }}>● ASCENDANCE EDUCATION</span>
        <span>↓ SCROLL</span>
      </div>
    </section>
  );
}
