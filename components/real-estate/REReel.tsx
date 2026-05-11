'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrambleIn } from '@/lib/scramble';

gsap.registerPlugin(ScrollTrigger);

export function REReel() {
  const sectionRef   = useRef<HTMLElement>(null);
  const headerRef    = useRef<HTMLDivElement>(null);
  const eyebrowRef   = useRef<HTMLSpanElement>(null);
  const headlineRef  = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef     = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: headerRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          if (eyebrowRef.current) scrambleIn(eyebrowRef.current, 'The Reel · Vol. III', 700);
          const lines = headlineRef.current?.querySelectorAll('.re-reel-line');
          lines?.forEach((line, i) => {
            gsap.fromTo(
              line,
              { clipPath: 'inset(0 0 100% 0)', y: '24px' },
              { clipPath: 'inset(0 0 0% 0)', y: '0px', duration: 0.95, ease: 'power3.out', delay: 0.2 + i * 0.18 },
            );
          });
        },
      });

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 92%',
        once: true,
        onEnter: () => {
          gsap.fromTo(
            containerRef.current,
            { clipPath: 'inset(0 50% 0 50%)' },
            { clipPath: 'inset(0 0% 0 0%)', duration: 1.4, ease: 'power3.inOut' },
          );
          if (videoRef.current) {
            gsap.fromTo(
              videoRef.current,
              { scale: 1.15 },
              { scale: 1.0, duration: 1.8, ease: 'power2.out' },
            );
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ background: 'var(--obsidian-1000)', borderTop: '1px solid var(--hairline)' }}
    >
      <div
        ref={headerRef}
        style={{
          maxWidth: '1440px', margin: '0 auto',
          padding: 'clamp(80px, 10vw, 128px) clamp(24px, 6vw, 96px) 56px',
        }}
      >
        <div style={{
          fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
          letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
          display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '24px',
        }}>
          <span style={{ width: '24px', height: '1px', background: 'var(--brass-400)' }} />
          <span ref={eyebrowRef}>The Reel · Vol. III</span>
        </div>

        <div ref={headlineRef}>
          {['Ninety seconds', 'of quiet light.'].map((line) => (
            <div key={line} className="re-line-clip">
              <h2
                className="re-reel-line"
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
        ref={containerRef}
        style={{
          position: 'relative', width: '100%', aspectRatio: '21 / 9',
          overflow: 'hidden', background: 'var(--obsidian-900)',
          clipPath: 'inset(0 50% 0 50%)',
        }}
      >
        <video
          ref={videoRef}
          autoPlay muted loop playsInline
          poster="/images/re-reel-poster.jpg"
          src="/videos/re-reel.mp4"
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            filter: 'saturate(0.65) contrast(1.08) brightness(0.82)',
          }}
        />

        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(10,11,13,0.45) 0%, transparent 25%, transparent 75%, rgba(10,11,13,0.85) 100%)',
          pointerEvents: 'none',
        }} />

        <div style={{
          position: 'absolute', bottom: '28px',
          left: 'clamp(24px, 6vw, 96px)', right: 'clamp(24px, 6vw, 96px)',
          display: 'flex', justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)', fontSize: '10px',
          letterSpacing: '0.18em', color: 'var(--silk-300)', pointerEvents: 'none',
        }}>
          <span>FRAME · 0001 / 2160</span>
          <span style={{ color: 'var(--brass-300)' }}>● REC · MERIDIAN TOWER</span>
          <span>24 FPS · ASC.MMXXVI</span>
        </div>
      </div>
    </section>
  );
}
