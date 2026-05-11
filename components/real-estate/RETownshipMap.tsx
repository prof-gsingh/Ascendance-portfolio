'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrambleIn } from '@/lib/scramble';
import { ZONES } from '@/lib/re-data';

gsap.registerPlugin(ScrollTrigger);

export function RETownshipMap() {
  const sectionRef  = useRef<HTMLElement>(null);
  const eyebrowRef  = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const mapRef      = useRef<HTMLDivElement>(null);
  const panelRef    = useRef<HTMLDivElement>(null);
  const markersRef  = useRef<HTMLButtonElement[]>([]);
  const [activeZone, setActiveZone] = useState(ZONES[1]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          if (eyebrowRef.current) scrambleIn(eyebrowRef.current, 'Vol. IV · Townships', 700);
          const lines = headlineRef.current?.querySelectorAll('.re-map-line');
          lines?.forEach((line, i) => {
            gsap.fromTo(
              line,
              { clipPath: 'inset(0 0 100% 0)', y: '20px' },
              { clipPath: 'inset(0 0 0% 0)', y: '0px', duration: 0.9, ease: 'power3.out', delay: 0.2 + i * 0.18 },
            );
          });

          gsap.fromTo(mapRef.current,
            { opacity: 0, scale: 0.96, y: 24 },
            { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: 0.4 });

          markersRef.current.forEach((marker, i) => {
            gsap.fromTo(marker,
              { scale: 0, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)', delay: 0.75 + i * 0.15 });
          });

          gsap.fromTo(panelRef.current,
            { x: 40, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.85, ease: 'power3.out', delay: 1.0 });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleZone = (zone: typeof ZONES[0]) => {
    if (!panelRef.current) return;
    gsap.to(panelRef.current, {
      opacity: 0, y: 6, duration: 0.18, ease: 'power2.in',
      onComplete: () => {
        setActiveZone(zone);
        gsap.to(panelRef.current, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' });
      },
    });
  };

  return (
    <section
      ref={sectionRef}
      id="process"
      style={{
        background: 'var(--obsidian-900)',
        padding: 'clamp(80px, 10vw, 128px) clamp(24px, 6vw, 96px)',
        borderTop: '1px solid var(--hairline)',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>

        <div style={{ marginBottom: '56px' }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
            display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '24px',
          }}>
            <span style={{ width: '24px', height: '1px', background: 'var(--brass-400)' }} />
            <span ref={eyebrowRef}>Vol. IV · Townships</span>
          </div>

          <div ref={headlineRef}>
            {['A 280-acre quarter.', 'Held quietly.'].map((line) => (
              <div key={line} className="re-line-clip">
                <h2
                  className="re-map-line"
                  style={{
                    fontFamily: 'var(--font-display)', fontWeight: 300,
                    fontSize: 'clamp(36px, 5vw, 64px)',
                    lineHeight: 1.05, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: 0,
                  }}
                >
                  {line}
                </h2>
              </div>
            ))}
          </div>
        </div>

        <div
          ref={mapRef}
          style={{
            position: 'relative', height: 'clamp(400px, 50vw, 580px)',
            borderRadius: '2px', overflow: 'hidden',
            boxShadow: 'var(--shadow-inset-hairline), var(--shadow-3)', opacity: 0,
          }}
        >
          <Image
            src="/images/home-division-re.jpg"
            alt="Township aerial" fill
            style={{ objectFit: 'cover', filter: 'saturate(0.5) contrast(1.1) brightness(0.6)' }}
          />

          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `
              linear-gradient(rgba(212,185,126,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(212,185,126,0.04) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }} />

          {ZONES.map((zone, i) => (
            <button
              key={zone.id}
              ref={el => { if (el) markersRef.current[i] = el; }}
              onClick={() => handleZone(zone)}
              style={{
                position: 'absolute', left: `${zone.x}%`, top: `${zone.y}%`,
                transform: 'translate(-50%, -50%)',
                width: '44px', height: '44px', borderRadius: '999px',
                border: activeZone.id === zone.id ? '1px solid var(--brass-400)' : '1px solid var(--hairline-strong)',
                background: activeZone.id === zone.id ? 'rgba(212,185,126,0.18)' : 'rgba(22,25,31,0.65)',
                backdropFilter: 'blur(8px)', cursor: 'pointer',
                fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 500,
                color: activeZone.id === zone.id ? 'var(--brass-300)' : 'var(--silk-300)',
                transition: 'all 200ms var(--ease-out-cinema)',
                zIndex: 2, scale: '0',
              }}
            >
              {zone.id}
              {activeZone.id === zone.id && (
                <span style={{
                  position: 'absolute', inset: '-8px', borderRadius: '999px',
                  border: '1px solid rgba(212,185,126,0.25)',
                  animation: 're-pulse-ring 2s ease-out infinite',
                }} />
              )}
            </button>
          ))}

          <div
            ref={panelRef}
            style={{
              position: 'absolute', top: '24px', right: '24px', width: '300px',
              padding: '24px 28px', borderRadius: '12px',
              background: 'rgba(22,25,31,0.58)',
              backdropFilter: 'blur(28px) saturate(1.2)',
              WebkitBackdropFilter: 'blur(28px) saturate(1.2)',
              border: '1px solid rgba(245,243,238,0.08)',
              boxShadow: 'var(--shadow-4)', zIndex: 3, opacity: 0,
            }}
          >
            <div style={{
              fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
              letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-300)',
            }}>
              Zone {activeZone.id}
            </div>
            <div style={{
              fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '26px',
              lineHeight: 1.1, color: 'var(--silk-100)', marginTop: '6px', letterSpacing: '-0.02em',
            }}>
              {activeZone.label}
            </div>

            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px',
              marginTop: '20px', paddingTop: '16px',
              borderTop: '1px solid rgba(245,243,238,0.08)',
            }}>
              {[['Acres', activeZone.acres], ['Units', activeZone.units], ['IRR', activeZone.irr]].map(([k, v]) => (
                <div key={k}>
                  <div style={{
                    fontFamily: 'var(--font-sans)', fontSize: '9px',
                    letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--silk-400)',
                  }}>{k}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', color: 'var(--platinum-300)', marginTop: '4px' }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes re-pulse-ring {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.8); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
