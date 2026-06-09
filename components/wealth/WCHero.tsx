'use client';
import { useRef } from 'react';

export function WCHero({ onConsult }: { onConsult: () => void }) {
  return (
    <section style={{
      minHeight: '100vh', position: 'relative', overflow: 'hidden',
      background: 'var(--obsidian-1000)', display: 'flex', alignItems: 'flex-end',
    }}>
      {/* Background photo */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <img
          src="/images/wc-hero.jpg"
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'brightness(0.55) contrast(1.1) saturate(0.85)' }}
        />
      </div>
      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(90deg, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.55) 40%, rgba(10,10,10,0.2) 70%, rgba(10,10,10,0.85) 100%), linear-gradient(180deg, rgba(10,10,10,0.5) 0%, transparent 30%, rgba(10,10,10,0.95) 100%)',
        pointerEvents: 'none', zIndex: 1,
      }}/>
      {/* Grain */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2, opacity: 0.18, mixBlendMode: 'overlay',
        backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.6'/></svg>")`,
      }}/>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 3, width: '100%', maxWidth: '1440px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 96px) clamp(64px, 8vw, 120px)' }}>
        <div style={{ animation: 'wc-fade-in 1.2s var(--ease-out-cinema) 0.2s both' }}>
          <span style={{
            fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em',
            textTransform: 'uppercase', color: 'var(--brass-400)',
            display: 'inline-flex', alignItems: 'center', gap: '14px',
          }}>
            <span style={{ width: '28px', height: '1px', background: 'var(--brass-500)', display: 'inline-block' }}/>
            Vol. I · MMXXVI · The Clinic
          </span>
        </div>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 300,
          fontSize: 'clamp(72px, 11vw, 184px)', lineHeight: 0.92, letterSpacing: '-0.035em',
          color: 'var(--silk-100)', margin: '28px 0 0', maxWidth: '14ch',
          animation: 'wc-rise 1.4s var(--ease-out-cinema) 0.4s both',
        }}>
          Capital,<br/><em style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--brass-400)' }}>examined</em><br/>under light.
        </h1>
        <p style={{
          fontFamily: 'var(--font-sans)', fontSize: '18px', lineHeight: 1.6, color: 'var(--silk-300)',
          margin: '36px 0 0', maxWidth: '50ch',
          animation: 'wc-fade-in 1.2s var(--ease-out-cinema) 1s both',
        }}>
          A clinic for wealth - diagnostic, prescriptive,<br/>and quietly stewarded across nine disciplines.
        </p>
        <div className="asc-hero-btns" style={{ marginTop: '56px', display: 'flex', gap: '18px', flexWrap: 'wrap', animation: 'wc-fade-in 1.2s var(--ease-out-cinema) 1.3s both' }}>
          <button onClick={onConsult} style={{
            fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase',
            borderRadius: '2px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '12px',
            padding: '16px 28px', border: 'none', background: 'var(--brass-500)', color: 'var(--obsidian-1000)',
            boxShadow: 'inset 0 1px 0 rgba(245,243,238,0.06), 0 0 32px rgba(212,185,126,0.15)',
            transition: 'background 220ms var(--ease-out-cinema)', whiteSpace: 'nowrap',
          }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'var(--brass-400)')}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--brass-500)')}
          >
            Request a Private Consultation <span>→</span>
          </button>
          <button onClick={() => document.getElementById('method')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase',
              borderRadius: '2px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '12px',
              padding: '15px 27px', border: '1px solid rgba(245,243,238,0.28)', background: 'transparent', color: 'var(--silk-100)',
              transition: 'border-color 220ms var(--ease-out-cinema), color 220ms var(--ease-out-cinema)', whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'var(--brass-400)'; el.style.color = 'var(--brass-400)'; }}
            onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = 'rgba(245,243,238,0.28)'; el.style.color = 'var(--silk-100)'; }}
          >
            View the Method
          </button>
        </div>
      </div>

      {/* Meta strip */}
      <div style={{
        position: 'absolute', bottom: '28px', left: 'clamp(20px, 5vw, 96px)', right: 'clamp(20px, 5vw, 96px)', zIndex: 4,
        display: 'flex', justifyContent: 'space-between',
        fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-500)',
        pointerEvents: 'none',
      }}>
        <span>28°36′N · 77°12′E</span>
        <span>EXAMINATION · DIAGNOSIS · PRESCRIPTION · STEWARDSHIP</span>
        <span>VOL · I · MMXXVI</span>
      </div>
    </section>
  );
}
