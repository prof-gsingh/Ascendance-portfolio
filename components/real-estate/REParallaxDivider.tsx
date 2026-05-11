'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Props {
  label?: string;
  index?: number;
}

export function REParallaxDivider({ label = 'ASCENDANCE · EST. MMXIX', index }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef      = useRef<HTMLDivElement>(null);
  const ringsRef     = useRef<HTMLDivElement>(null);
  const textRef      = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.5,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(gridRef.current,  { y: p * -18 });
          gsap.set(ringsRef.current, { y: p * -48 });
          gsap.set(textRef.current,  { y: p * -88 });
        },
      });

      gsap.fromTo(containerRef.current,
        { opacity: 0 },
        {
          opacity: 1, duration: 0.7, ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 92%',
            once: true,
          },
        });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        height: '200px',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--obsidian-1000)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 0,
      }}
    >
      <div
        ref={gridRef}
        style={{
          position: 'absolute',
          inset: '-20%',
          willChange: 'transform',
          backgroundImage: `
            linear-gradient(rgba(212,185,126,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,185,126,0.04) 1px, transparent 1px)
          `,
          backgroundSize: '72px 72px',
        }}
      />

      <div
        ref={ringsRef}
        style={{
          position: 'absolute', inset: 0, willChange: 'transform',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        {[340, 230, 140].map((size, i) => (
          <div
            key={size}
            style={{
              position: 'absolute',
              width: size, height: size,
              borderRadius: '50%',
              border: `1px solid rgba(212,185,126,${0.06 - i * 0.015})`,
            }}
          />
        ))}
        <div style={{ position: 'absolute', width: '1px', height: '60px', background: 'rgba(212,185,126,0.08)' }} />
        <div style={{ position: 'absolute', height: '1px', width: '60px', background: 'rgba(212,185,126,0.08)' }} />
      </div>

      <div
        ref={textRef}
        style={{
          position: 'relative', zIndex: 2, willChange: 'transform',
          display: 'flex', alignItems: 'center', gap: '20px',
        }}
      >
        <span style={{ width: '56px', height: '1px', background: 'rgba(212,185,126,0.25)' }} />
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '10px',
          letterSpacing: '0.28em', color: 'var(--silk-500)', textTransform: 'uppercase',
        }}>
          {index !== undefined ? `§ 0${index} · ` : ''}{label}
        </span>
        <span style={{ width: '56px', height: '1px', background: 'rgba(212,185,126,0.25)' }} />
      </div>
    </div>
  );
}
