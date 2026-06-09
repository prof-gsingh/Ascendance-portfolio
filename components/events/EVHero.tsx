'use client';
import { Button } from '../primitives/Button';
import { Eyebrow } from '../primitives/Eyebrow';

const IMG = '/images/ev-hero.jpg';

export function EVHero({ onCommission, onOccasions }: { onCommission?: () => void; onOccasions?: () => void }) {
  return (
    <section style={{
      position: 'relative', width: '100%', height: '100vh', minHeight: '720px',
      overflow: 'hidden', background: 'var(--obsidian-1000)', display: 'flex', alignItems: 'flex-end',
    }}>
      {/* Background — aggressively desaturated and darkened */}
      {/* The warm amber/gold ballroom lighting must yield to the obsidian palette */}
      <img src={IMG} alt="" aria-hidden style={{
        position: 'absolute', inset: '-4% 0', width: '100%', height: '108%',
        objectFit: 'cover', objectPosition: 'center 30%',
        filter: 'saturate(0.12) contrast(1.22) brightness(0.28)',
      }} />

      {/* Grain overlay */}
      <div className="re-grain" style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }} />

      {/* Overlay L1 — left-to-right (text zone is left half) */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background:
          'linear-gradient(to right,' +
          '  rgba(10,11,13,0.98) 0%,' +
          '  rgba(10,11,13,0.96) 20%,' +
          '  rgba(10,11,13,0.88) 40%,' +
          '  rgba(10,11,13,0.62) 60%,' +
          '  rgba(10,11,13,0.28) 80%,' +
          '  rgba(10,11,13,0.10) 100%)',
      }} />

      {/* Overlay L2 — top-down (for the meta labels at the top) */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background: 'linear-gradient(to bottom, rgba(10,11,13,0.88) 0%, rgba(10,11,13,0.45) 15%, transparent 30%)',
      }} />

      {/* Overlay L3 — bottom-up (for content area and meta strip) */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background: 'linear-gradient(to top, rgba(10,11,13,0.98) 0%, rgba(10,11,13,0.72) 22%, transparent 48%)',
      }} />

      {/* Overlay L4 — radial kill for chandelier/ceiling brightness (upper-center) */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 68% 36%, rgba(10,11,13,0.82) 0%, rgba(10,11,13,0.45) 28%, transparent 60%)',
      }} />

      {/* Overlay L5 — subtle brass atmosphere (left accent) */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 8% 80%, rgba(212,185,126,0.08) 0%, transparent 45%)',
      }} />

      {/* Top meta labels */}
      <div style={{
        position: 'absolute', top: 'clamp(90px, 9vw, 120px)', left: 'clamp(20px, 4vw, 48px)',
        zIndex: 4, fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em',
        color: 'var(--silk-500)', textTransform: 'uppercase',
      }}>
        Division IV · MMXXVI · Ascendance Events
      </div>
      <div className="asc-hero-meta-top-right" style={{
        position: 'absolute', top: 'clamp(90px, 9vw, 120px)', right: 'clamp(20px, 4vw, 48px)',
        zIndex: 4, textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '10px',
        letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase',
      }}>
        Weddings · Fairs · Galas · Occasions
      </div>

      {/* Hero content */}
      <div style={{
        position: 'relative', zIndex: 4, maxWidth: '1440px', width: '100%',
        margin: '0 auto', padding: '0 clamp(24px, 5vw, 96px) clamp(64px, 8vw, 120px)',
      }}>
        <div style={{ animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 0.2s both' }}>
          <Eyebrow>Vol. I · MMXXVI · Events</Eyebrow>
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 300,
          fontSize: 'clamp(60px, 9vw, 152px)', lineHeight: 0.92,
          letterSpacing: '-0.035em', color: 'var(--silk-100)',
          margin: '24px 0 0', maxWidth: '14ch',
          animation: 'asc-rise 1.4s var(--ease-out-cinema) 0.4s both',
          textShadow: '0 2px 64px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.85)',
        }}>
          Events,<br />choreographed<br />
          <em style={{
            fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300,
            textShadow: '0 0 48px rgba(212,185,126,0.35), 0 2px 64px rgba(0,0,0,0.95)',
          }}>with precision.</em>
        </h1>

        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: 'clamp(15px, 1.2vw, 18px)', lineHeight: 1.6,
          color: 'var(--silk-200)', marginTop: '36px', maxWidth: '50ch',
          animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 0.9s both',
          textShadow: '0 1px 24px rgba(0,0,0,0.8)',
        }}>
          An event practice built on the same discipline as our other verticals —
          every occasion conceived with intent, designed with restraint, and executed
          with an accountability that outlasts the day itself.
        </p>

        <div className="asc-hero-btns" style={{
          marginTop: '52px', display: 'flex', gap: '20px', flexWrap: 'wrap',
          animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 1.2s both',
        }}>
          <Button variant="primary" size="lg" onClick={onCommission}>Commission an Event</Button>
          <Button variant="secondary" size="lg" arrow={false} onClick={onOccasions}>View Occasions</Button>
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
        <span>IND · UAE · GBR</span>
        <span style={{ color: 'var(--brass-500)' }}>● ASCENDANCE EVENTS</span>
        <span>↓ SCROLL</span>
      </div>
    </section>
  );
}
