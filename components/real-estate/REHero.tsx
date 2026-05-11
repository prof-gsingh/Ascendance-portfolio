'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from './ui/Button';
import { scrambleIn } from '@/lib/scramble';

gsap.registerPlugin(ScrollTrigger);

const LINES = ['From land', 'to clearance,', 'quietly held.'];

export function REHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef      = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const eyebrowTxt = useRef<HTMLSpanElement>(null);
  const linesRef   = useRef<HTMLSpanElement[]>([]);
  const bodyRef    = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const coordsRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      tl.fromTo(bgRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 2.0, ease: 'power2.out' }, 0);

      tl.set(eyebrowRef.current, { opacity: 1 }, 0.4);
      tl.call(() => {
        if (eyebrowTxt.current) scrambleIn(eyebrowTxt.current, 'Vol. III · MMXXVI', 900);
      }, [], 0.4);

      LINES.forEach((_, i) => {
        tl.fromTo(linesRef.current[i],
          { clipPath: 'inset(0 0 100% 0)', y: '18px' },
          { clipPath: 'inset(0 0 0% 0)',   y: '0px', duration: 1.05, ease: 'power3.out' },
          0.6 + i * 0.22);
      });

      tl.fromTo(bodyRef.current,
        { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out' }, 1.35);
      tl.fromTo(buttonsRef.current,
        { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7,  ease: 'power2.out' }, 1.58);
      tl.fromTo(coordsRef.current,
        { opacity: 0 }, { opacity: 1, duration: 0.5 }, 1.92);

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5,
        onUpdate: (self) => {
          if (bgRef.current) gsap.set(bgRef.current, { y: self.progress * 55 });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--obsidian-1000)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div
        ref={bgRef}
        style={{
          position: 'absolute',
          inset: '-4% 0',
          willChange: 'transform, opacity',
          opacity: 0,
        }}
      >
        <Image
          src="/hero-image.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center 28%' }}
        />
      </div>

      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background:
          'linear-gradient(to right,' +
          '  rgba(10,11,13,0.97) 0%,' +
          '  rgba(10,11,13,0.94) 18%,' +
          '  rgba(10,11,13,0.80) 36%,' +
          '  rgba(10,11,13,0.44) 58%,' +
          '  rgba(10,11,13,0.12) 80%,' +
          '  rgba(10,11,13,0.0) 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(to bottom, rgba(10,11,13,0.72) 0%, transparent 32%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'linear-gradient(to top, rgba(10,11,13,0.88) 0%, transparent 38%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(ellipse at 68% 28%, rgba(212,185,126,0.09) 0%, transparent 52%)',
      }} />

      <div className="re-grain" style={{ position: 'absolute', inset: 0, zIndex: 2 }} />

      <div style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '0 clamp(20px, 3vw, 32px)',
        paddingTop: '120px',
      }}>
        <div ref={eyebrowRef} style={{ marginBottom: '32px', opacity: 0 }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
            display: 'inline-flex', alignItems: 'center', gap: '12px',
          }}>
            <span style={{ width: '24px', height: '1px', background: 'var(--brass-400)', flexShrink: 0 }} />
            <span ref={eyebrowTxt}>Vol. III · MMXXVI</span>
          </div>
        </div>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 300,
          fontSize: 'clamp(3rem, 8vw, 8rem)',
          lineHeight: 1.0,
          letterSpacing: '-0.03em',
          color: 'var(--silk-100)',
          margin: 0,
        }}>
          {LINES.map((line, i) => (
            <span key={line} className="re-line-clip">
              <span
                ref={el => { if (el) linesRef.current[i] = el; }}
                style={{ display: 'block' }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div style={{ maxWidth: '520px' }}>
          <p ref={bodyRef} style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(14px, 1.1vw, 17px)',
            lineHeight: 1.78,
            color: 'var(--silk-300)',
            marginTop: '36px',
            opacity: 0,
          }}>
            Eight practices across five jurisdictions - land, residentials,
            institutional, commercial, rentals, luxury apartments, farmhouses,
            office complexes. Acquired, structured, and stewarded under one
            accountable signature.
          </p>

          <div ref={buttonsRef} style={{
            marginTop: '48px',
            display: 'flex', gap: '14px', flexWrap: 'wrap',
            opacity: 0,
          }}>
            <Button variant="primary" href="#re-briefing" icon="arrow">
              Request a Private Briefing
            </Button>
            <Button variant="secondary" href="#portfolio">
              View the Portfolio
            </Button>
          </div>
        </div>
      </div>

      <div ref={coordsRef} style={{
        position: 'absolute',
        bottom: '26px',
        left: 'clamp(20px, 3vw, 32px)',
        right: 'clamp(20px, 3vw, 32px)',
        display: 'flex', justifyContent: 'space-between',
        fontFamily: 'var(--font-mono)', fontSize: '10px',
        letterSpacing: '0.18em', color: 'var(--silk-500)',
        zIndex: 10, opacity: 0,
      }}>
        <span>IND · ARE · GBR · SGP · USA</span>
        <span>↓ SCROLL</span>
        <span>EST · MMXIX</span>
      </div>
    </section>
  );
}
