'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrambleIn } from '@/lib/scramble';
import { MILESTONES } from '@/lib/re-data';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    num: '01',
    title: 'Architecture',
    body: 'Every project begins with structural truth. We employ senior architects with cross-continental experience - designing not just for beauty, but for climatic resilience, regulatory longevity, and asset appreciation.',
  },
  {
    num: '02',
    title: 'Construction',
    body: 'Our build teams operate under Six Sigma tolerances. Grade-A imported materials, third-party audited at every milestone. 18-month average timeline is not a target - it is a contractual guarantee.',
  },
  {
    num: '03',
    title: 'Interiors',
    body: 'Turnkey does not mean standard. Custom acoustic engineering, smart climate integration, KNX automation, and bespoke joinery - all specified by our in-house design studio. Handed over move-in ready.',
  },
  {
    num: '04',
    title: 'Legal & Clearance',
    body: 'A dedicated legal division ensures zero-gap title insurance, multi-jurisdiction compliance, and an average 45-day clearance guarantee. The investor signs once. We handle everything else.',
  },
];

export function REAbout() {
  const sectionRef  = useRef<HTMLElement>(null);
  const eyebrowRef  = useRef<HTMLSpanElement>(null);
  const headRef     = useRef<HTMLDivElement>(null);
  const bodyRef     = useRef<HTMLParagraphElement>(null);
  const quoteRef    = useRef<HTMLQuoteElement>(null);
  const pillarsRef  = useRef<HTMLDivElement[]>([]);
  const timelineRef = useRef<HTMLDivElement>(null);
  const statsRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 78%',
        once: true,
        onEnter: () => {
          if (eyebrowRef.current) scrambleIn(eyebrowRef.current, 'About Ascendance', 700);

          const lines = headRef.current?.querySelectorAll('.re-about-line');
          lines?.forEach((line, i) => {
            gsap.fromTo(line,
              { clipPath: 'inset(0 0 100% 0)', y: '18px' },
              { clipPath: 'inset(0 0 0% 0)', y: '0px', duration: 0.9, ease: 'power3.out', delay: 0.2 + i * 0.15 });
          });

          gsap.fromTo(bodyRef.current,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out', delay: 0.55 });

          gsap.fromTo(quoteRef.current,
            { opacity: 0, x: -20 },
            { opacity: 1, x: 0, duration: 0.85, ease: 'power2.out', delay: 0.75 });
        },
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 65%',
        once: true,
        onEnter: () => {
          pillarsRef.current.forEach((el, i) => {
            gsap.fromTo(el,
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: i * 0.12 });
          });
        },
      });

      ScrollTrigger.create({
        trigger: timelineRef.current,
        start: 'top 82%',
        once: true,
        onEnter: () => {
          const items = timelineRef.current?.querySelectorAll('.re-timeline-item');
          items?.forEach((item, i) => {
            gsap.fromTo(item,
              { opacity: 0, x: -28 },
              { opacity: 1, x: 0, duration: 0.65, ease: 'power3.out', delay: i * 0.1 });
          });

          gsap.fromTo(statsRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.55 });
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      style={{
        background: 'var(--obsidian-1000)',
        borderTop: '1px solid var(--hairline)',
        padding: 'clamp(80px, 10vw, 128px) clamp(20px, 3vw, 32px)',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '5fr 7fr',
          gap: 'clamp(40px, 6vw, 96px)',
          alignItems: 'start',
          marginBottom: 'clamp(64px, 8vw, 100px)',
        }}>
          <div>
            <div style={{
              fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
              letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
              display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '28px',
            }}>
              <span style={{ width: '24px', height: '1px', background: 'var(--brass-400)' }} />
              <span ref={eyebrowRef}>About Ascendance</span>
            </div>

            <div ref={headRef} style={{ marginBottom: '28px' }}>
              {["We don't build", 'properties.', 'We author', 'landmarks.'].map(line => (
                <div key={line} className="re-line-clip">
                  <h2
                    className="re-about-line"
                    style={{
                      fontFamily: 'var(--font-display)', fontWeight: 300,
                      fontSize: 'clamp(32px, 4vw, 56px)',
                      lineHeight: 1.0, letterSpacing: '-0.028em', color: 'var(--silk-100)',
                      margin: 0,
                    }}
                  >{line}</h2>
                </div>
              ))}
            </div>

            <p
              ref={bodyRef}
              style={{
                fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.78,
                color: 'var(--silk-300)', maxWidth: '44ch', opacity: 0, marginBottom: '36px',
              }}
            >
              {`Ascendance is India's only fully-integrated property developer - handling architecture, construction, interiors, and legal clearance under one roof. No outsourcing. No divided accountability. Every rupee of capital is tracked against a contractual milestone.`}
            </p>

            <blockquote
              ref={quoteRef}
              style={{
                opacity: 0,
                borderLeft: '2px solid var(--brass-400)',
                paddingLeft: '20px',
                margin: 0,
              }}
            >
              <p style={{
                fontFamily: 'var(--font-display)', fontWeight: 300,
                fontStyle: 'italic',
                fontSize: 'clamp(16px, 1.4vw, 22px)',
                lineHeight: 1.5, letterSpacing: '-0.01em',
                color: 'var(--silk-200)', margin: '0 0 10px',
              }}>
                {`"The investor should never have to ask where their money is. They should be able to see it - in steel, in stone, in the returns."`}
              </p>
              <cite style={{
                fontFamily: 'var(--font-mono)', fontSize: '10px',
                letterSpacing: '0.14em', textTransform: 'uppercase',
                color: 'var(--silk-500)', fontStyle: 'normal',
              }}>
                Founder · Ascendance Group
              </cite>
            </blockquote>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {PILLARS.map((p, i) => (
              <div
                key={p.num}
                ref={el => { if (el) pillarsRef.current[i] = el; }}
                style={{ padding: '28px 0', borderTop: '1px solid var(--hairline)', opacity: 0 }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '44px 1fr', gap: '20px', alignItems: 'start' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)', fontSize: '10px',
                    color: 'var(--brass-400)', letterSpacing: '0.08em', paddingTop: '4px',
                  }}>{p.num}</span>
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500,
                      letterSpacing: '0.01em', color: 'var(--silk-100)', marginBottom: '10px',
                    }}>{p.title}</div>
                    <p style={{
                      fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: 1.72,
                      color: 'var(--silk-400)', margin: 0,
                    }}>{p.body}</p>
                  </div>
                </div>
              </div>
            ))}
            <div style={{ height: '1px', background: 'var(--hairline)' }} />
          </div>
        </div>

        <div ref={timelineRef} style={{ marginBottom: 'clamp(48px, 6vw, 72px)' }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: '9px',
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--silk-500)', marginBottom: '28px',
          }}>
            Company Timeline
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {MILESTONES.map((m) => (
              <div
                key={m.year}
                className="re-timeline-item"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '100px 180px 1fr',
                  gap: '24px',
                  alignItems: 'baseline',
                  padding: '18px 0',
                  borderTop: '1px solid var(--hairline)',
                  opacity: 0,
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--brass-400)', letterSpacing: '0.1em' }}>{m.year}</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 500, color: 'var(--silk-200)', letterSpacing: '0.01em' }}>{m.label}</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'var(--silk-500)', lineHeight: 1.6 }}>{m.detail}</span>
              </div>
            ))}
            <div style={{ height: '1px', background: 'var(--hairline)' }} />
          </div>
        </div>

        <div
          ref={statsRef}
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
            gap: '1px', background: 'var(--hairline)',
            border: '1px solid var(--hairline)', borderRadius: '2px',
            overflow: 'hidden', opacity: 0,
          }}
        >
          {[
            { value: '5',    unit: 'Juris.',  label: 'IND · ARE · GBR · SGP · USA' },
            { value: 'VIII', unit: '',        label: 'Real-estate practices under one roof' },
            { value: 'XII',  unit: '',        label: 'Active city operating desks' },
            { value: '100%', unit: '',        label: 'In-house lead counsel, all mandates' },
            { value: '48',   unit: 'Hr',      label: 'Guaranteed briefing response window' },
          ].map(s => (
            <div key={s.label} style={{ background: 'var(--obsidian-900)', padding: '28px 24px' }}>
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'clamp(22px, 2.4vw, 34px)',
                color: 'var(--brass-300)', lineHeight: 1, letterSpacing: '-0.02em',
              }}>
                {s.value}
                {s.unit && <span style={{ fontSize: '0.48em', color: 'var(--silk-500)', marginLeft: '5px' }}>{s.unit}</span>}
              </div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', color: 'var(--silk-400)', lineHeight: 1.5, marginTop: '10px' }}>{s.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
