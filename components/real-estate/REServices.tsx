'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrambleIn } from '@/lib/scramble';
import { VOLUME_TAXONOMY } from '@/lib/re-data';

gsap.registerPlugin(ScrollTrigger);

function VolumeEntry({ vol, index }: { vol: typeof VOLUME_TAXONOMY[0]; index: number }) {
  const rowRef    = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLSpanElement>(null);
  const headRef   = useRef<HTMLHeadingElement>(null);
  const bodyRef   = useRef<HTMLParagraphElement>(null);
  const metaRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rowRef.current,
        start: 'top 82%',
        once: true,
        onEnter: () => {
          if (markerRef.current) scrambleIn(markerRef.current, `§ 0${index + 1} · ${vol.label.toUpperCase()}`, 600);

          gsap.fromTo(headRef.current,
            { clipPath: 'inset(0 0 100% 0)', y: '16px' },
            { clipPath: 'inset(0 0 0% 0)', y: '0px', duration: 0.85, ease: 'power3.out', delay: 0.18 });

          gsap.fromTo(bodyRef.current,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out', delay: 0.38 });

          gsap.fromTo(metaRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.55 });
        },
      });
    }, rowRef);
    return () => ctx.revert();
  }, [index, vol.label]);

  const isEven = index % 2 === 0;

  return (
    <div
      ref={rowRef}
      style={{ borderTop: '1px solid var(--hairline)', padding: 'clamp(48px, 6vw, 72px) 0' }}
    >
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(32px, 5vw, 72px)', alignItems: 'center',
      }}>
        <div style={{ order: isEven ? 0 : 1 }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: '10px',
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--brass-400)', marginBottom: '20px',
            display: 'flex', alignItems: 'center', gap: '12px',
          }}>
            <span style={{ width: '20px', height: '1px', background: 'var(--brass-400)' }} />
            <span ref={markerRef}>{`§ 0${index + 1} · ${vol.label.toUpperCase()}`}</span>
          </div>

          <div className="re-line-clip" style={{ marginBottom: '20px' }}>
            <h3
              ref={headRef}
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 300,
                fontSize: 'clamp(26px, 3vw, 44px)',
                lineHeight: 1.05, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: 0,
              }}
            >
              {vol.label}.<br />
              <span style={{ color: 'var(--silk-400)', fontSize: '0.62em', letterSpacing: '-0.01em' }}>{vol.subtitle}</span>
            </h3>
          </div>

          <p
            ref={bodyRef}
            style={{
              fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: 1.78,
              color: 'var(--silk-300)', maxWidth: '46ch', opacity: 0, marginBottom: '32px',
            }}
          >
            {vol.body}
          </p>

          <div ref={metaRef} style={{ opacity: 0, display: 'flex', flexDirection: 'column', gap: '0' }}>
            {[
              ['Typical Horizon',  vol.horizon],
              ['Min. Engagement',  vol.minEngagement],
              ['Jurisdictions',    vol.jurisdictions],
              ['Lead Counsel',     vol.leadCounsel],
            ].map(([label, value]) => (
              <div key={label} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
                padding: '10px 0', borderBottom: '1px solid var(--hairline)',
              }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--silk-500)', letterSpacing: '0.04em' }}>{label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--silk-200)', letterSpacing: '0.04em' }}>{value}</span>
              </div>
            ))}

            <div style={{ paddingTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {vol.subcats.map(s => (
                <span key={s} style={{
                  fontFamily: 'var(--font-mono)', fontSize: '9px',
                  letterSpacing: '0.14em', textTransform: 'uppercase',
                  padding: '5px 11px', border: '1px solid var(--hairline-brass)',
                  color: 'var(--brass-400)', borderRadius: '2px',
                }}>{s}</span>
              ))}
            </div>

            <div style={{
              marginTop: '24px', display: 'inline-flex', alignItems: 'center', gap: '10px',
              fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
              letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
              cursor: 'pointer', borderBottom: '1px solid var(--brass-400)',
              paddingBottom: '2px', width: 'fit-content',
            }}>
              Read the brief →
            </div>
          </div>
        </div>

        <div style={{
          order: isEven ? 1 : 0,
          position: 'relative', height: 'clamp(280px, 32vw, 460px)',
          borderRadius: '2px', overflow: 'hidden', border: '1px solid var(--hairline)',
        }}>
          <Image
            src={vol.img} alt={vol.label} fill
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectFit: 'cover', filter: 'saturate(0.5) contrast(1.1) brightness(0.72)' }}
          />
          <div style={{
            position: 'absolute', bottom: '16px', left: '16px',
            fontFamily: 'var(--font-mono)', fontSize: '10px',
            letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
            background: 'rgba(10,11,13,0.72)', backdropFilter: 'blur(8px)',
            padding: '6px 12px', borderRadius: '2px', border: '1px solid var(--hairline-brass)',
          }}>
            Vol. {vol.id} · {vol.label}
          </div>
        </div>
      </div>
    </div>
  );
}

export function REServices() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headRef    = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          if (eyebrowRef.current) scrambleIn(eyebrowRef.current, 'The Practice', 700);
          if (headRef.current) {
            gsap.fromTo(headRef.current,
              { clipPath: 'inset(0 0 100% 0)', y: '20px' },
              { clipPath: 'inset(0 0 0% 0)', y: '0px', duration: 0.95, ease: 'power3.out', delay: 0.2 });
          }
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      style={{
        background: 'var(--obsidian-1000)',
        borderTop: '1px solid var(--hairline)',
        padding: 'clamp(72px, 9vw, 112px) clamp(20px, 3vw, 32px)',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>

        <div style={{ marginBottom: 'clamp(48px, 6vw, 72px)' }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
            display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '20px',
          }}>
            <span style={{ width: '24px', height: '1px', background: 'var(--brass-400)' }} />
            <span ref={eyebrowRef}>The Practice</span>
          </div>
          <div className="re-line-clip">
            <h2
              ref={headRef}
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 300,
                fontSize: 'clamp(30px, 4.5vw, 58px)',
                lineHeight: 1.0, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: 0,
              }}
            >
              Eight volumes. Every mandate.
            </h2>
          </div>
        </div>

        {VOLUME_TAXONOMY.map((vol, i) => (
          <VolumeEntry key={vol.id} vol={vol} index={i} />
        ))}

        <div style={{ height: '1px', background: 'var(--hairline)' }} />
      </div>
    </section>
  );
}
