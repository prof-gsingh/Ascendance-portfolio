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
      <img src={IMG} alt="" aria-hidden
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.45) contrast(1.1) brightness(0.42)' }}
      />
      <div className="re-grain" style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(100deg, rgba(10,11,13,0.97) 0%, rgba(10,11,13,0.75) 38%, rgba(10,11,13,0.28) 68%, rgba(10,11,13,0.58) 100%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'radial-gradient(ellipse at 50% 100%, transparent 30%, rgba(10,11,13,0.72) 100%)', pointerEvents: 'none' }} />

      <div style={{ position: 'absolute', top: 'clamp(90px, 9vw, 120px)', left: 'clamp(20px, 4vw, 48px)', zIndex: 3, fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>
        Division IV · MMXXVI · Ascendance Events
      </div>
      <div className="asc-hero-meta-top-right" style={{ position: 'absolute', top: 'clamp(90px, 9vw, 120px)', right: 'clamp(20px, 4vw, 48px)', zIndex: 3, textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>
        Weddings · Fairs · Galas · Occasions
      </div>

      <div style={{ position: 'relative', zIndex: 3, maxWidth: '1440px', width: '100%', margin: '0 auto', padding: '0 clamp(24px, 5vw, 96px) clamp(64px, 8vw, 120px)' }}>
        <div style={{ animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 0.2s both' }}>
          <Eyebrow>Vol. I · MMXXVI · Events</Eyebrow>
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 300,
          fontSize: 'clamp(64px, 9vw, 152px)', lineHeight: 0.92,
          letterSpacing: '-0.035em', color: 'var(--silk-100)', margin: '24px 0 0', maxWidth: '14ch',
          animation: 'asc-rise 1.4s var(--ease-out-cinema) 0.4s both',
        }}>
          Events,<br />choreographed<br /><em style={{ fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300 }}>with precision.</em>
        </h1>
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: '18px', lineHeight: 1.55,
          color: 'var(--silk-200)', marginTop: '40px', maxWidth: '54ch',
          animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 0.9s both',
        }}>
          An event practice built on the same discipline as our other verticals —
          every occasion conceived with intent, designed with restraint, and executed
          with an accountability that outlasts the day itself.
        </p>
        <div className="asc-hero-btns" style={{ marginTop: '56px', display: 'flex', gap: '20px', flexWrap: 'wrap', animation: 'asc-fade-in 1.2s var(--ease-out-cinema) 1.2s both' }}>
          <Button variant="primary" size="lg" onClick={onCommission}>Commission an Event</Button>
          <Button variant="secondary" size="lg" arrow={false} onClick={onOccasions}>View Occasions</Button>
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: '24px', left: 'clamp(20px, 4vw, 48px)', right: 'clamp(20px, 4vw, 48px)', zIndex: 3,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase',
      }}>
        <span>IND · UAE · GBR</span>
        <span style={{ color: 'var(--brass-400)' }}>● ASCENDANCE EVENTS</span>
        <span>Scroll to enter</span>
      </div>
    </section>
  );
}
