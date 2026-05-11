'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrambleIn } from '@/lib/scramble';
import { VOLUME_TAXONOMY } from '@/lib/re-data';

gsap.registerPlugin(ScrollTrigger);

const COL: React.CSSProperties = {
  fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500,
  letterSpacing: '0.18em', textTransform: 'uppercase',
  color: 'var(--silk-500)', padding: '0 0 12px',
  borderBottom: '1px solid var(--hairline-strong)',
};

export function REPerformanceMatrix() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headRef    = useRef<HTMLHeadingElement>(null);
  const rowRefs    = useRef<HTMLDivElement[]>([]);
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          if (eyebrowRef.current) scrambleIn(eyebrowRef.current, 'Engagement Matrix', 700);

          if (headRef.current) {
            gsap.fromTo(headRef.current,
              { clipPath: 'inset(0 0 100% 0)', y: '24px' },
              { clipPath: 'inset(0 0 0% 0)', y: '0px', duration: 0.95, ease: 'power3.out', delay: 0.22 });
          }

          rowRefs.current.forEach((row, i) => {
            gsap.fromTo(row,
              { opacity: 0, x: -32 },
              { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out', delay: 0.4 + i * 0.08 });
          });

          gsap.fromTo(metricsRef.current,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 1.1 });
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const CELL: React.CSSProperties = {
    fontFamily: 'var(--font-sans)', fontSize: '13px',
    color: 'var(--silk-300)', padding: '16px 0',
    borderBottom: '1px solid var(--hairline)',
  };

  return (
    <section
      ref={sectionRef}
      id="matrix"
      style={{
        background: 'var(--obsidian-900)',
        padding: 'clamp(72px, 9vw, 112px) clamp(20px, 3vw, 32px)',
        borderTop: '1px solid var(--hairline)',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>

        <div style={{ marginBottom: '52px' }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
            display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '20px',
          }}>
            <span style={{ width: '24px', height: '1px', background: 'var(--brass-400)' }} />
            <span ref={eyebrowRef}>Engagement Matrix</span>
          </div>
          <div className="re-line-clip">
            <h2
              ref={headRef}
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 300,
                fontSize: 'clamp(28px, 4vw, 52px)',
                lineHeight: 1.05, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: 0,
              }}
            >
              Eight practices. One engagement.
            </h2>
          </div>
        </div>

        <div
          style={{
            background: 'rgba(22,25,31,0.55)',
            backdropFilter: 'blur(16px) saturate(1.2)',
            WebkitBackdropFilter: 'blur(16px) saturate(1.2)',
            border: '1px solid var(--glass-border)',
            borderRadius: '2px', padding: '32px 36px',
            boxShadow: 'var(--shadow-3)', marginBottom: '48px',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr 1fr 1.4fr 2fr 1fr', gap: '16px', marginBottom: '4px' }}>
            {['Service', 'Horizon', 'Min. Engagement', 'Jurisdictions', 'Sub-categories', 'Counsel'].map(col => (
              <div key={col} style={COL}>{col}</div>
            ))}
          </div>

          {VOLUME_TAXONOMY.map((vol, i) => (
            <div
              key={vol.id}
              ref={el => { if (el) rowRefs.current[i] = el; }}
              style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.2fr 1fr 1.4fr 2fr 1fr', gap: '16px', opacity: 0 }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(212,185,126,0.04)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              <div style={{ ...CELL }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--brass-500)', marginRight: '8px' }}>{vol.id}</span>
                <span style={{ color: 'var(--silk-100)', fontWeight: 400 }}>{vol.label}</span>
              </div>
              <div style={{ ...CELL, fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--silk-400)' }}>{vol.horizon}</div>
              <div style={{ ...CELL, fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--platinum-300)' }}>{vol.minEngagement}</div>
              <div style={{ ...CELL, fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--silk-500)', letterSpacing: '0.04em' }}>{vol.jurisdictions}</div>
              <div style={{ ...CELL, color: 'var(--silk-500)', fontSize: '12px' }}>{vol.subcats.join(' · ')}</div>
              <div style={{ ...CELL, fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--brass-400)' }}>{vol.leadCounsel}</div>
            </div>
          ))}
        </div>

        <div
          ref={metricsRef}
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '1px', background: 'var(--hairline)',
            border: '1px solid var(--hairline)', borderRadius: '2px',
            overflow: 'hidden', opacity: 0,
          }}
        >
          {[
            { value: 'VIII', unit: '',    label: 'Real-estate practices under one roof' },
            { value: 'XII',  unit: '',    label: 'Active city operating desks' },
            { value: '5',    unit: 'Jur', label: 'IND · ARE · GBR · SGP · USA' },
            { value: '100%', unit: '',    label: 'In-house lead counsel, all mandates' },
            { value: '48',   unit: 'Hr',  label: 'Guaranteed briefing response window' },
          ].map(m => (
            <div key={m.label} style={{ background: 'var(--obsidian-800)', padding: '28px 24px' }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 'clamp(24px, 2.8vw, 38px)',
                color: 'var(--brass-300)', lineHeight: 1, letterSpacing: '-0.02em',
              }}>
                {m.value}
                {m.unit && <span style={{ fontSize: '0.48em', color: 'var(--silk-500)', marginLeft: '4px' }}>{m.unit}</span>}
              </div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--silk-400)', lineHeight: 1.5, marginTop: '12px' }}>{m.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
