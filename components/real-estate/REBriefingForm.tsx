'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from './ui/Button';
import { scrambleIn } from '@/lib/scramble';
import { BRACKETS } from '@/lib/re-data';

gsap.registerPlugin(ScrollTrigger);

export function REBriefingForm() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef    = useRef<HTMLDivElement>(null);
  const rightRef   = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const [vals, setVals] = useState({ name: '', email: '', bracket: BRACKETS[1] });
  const [focus, setFocus] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 78%',
        once: true,
        onEnter: () => {
          if (eyebrowRef.current) scrambleIn(eyebrowRef.current, 'Briefing · By Invitation', 700);

          gsap.fromTo(leftRef.current,
            { opacity: 0, x: -40 },
            { opacity: 1, x: 0, duration: 1.0, ease: 'power3.out', delay: 0.1 });
          gsap.fromTo(rightRef.current,
            { opacity: 0, x: 40 },
            { opacity: 1, x: 0, duration: 1.0, ease: 'power3.out', delay: 0.25 });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const fieldStyle = (field: string): React.CSSProperties => ({
    background: 'transparent', border: 'none',
    borderBottom: focus === field ? '1px solid var(--brass-400)' : '1px solid var(--silk-600)',
    color: 'var(--silk-100)', fontFamily: 'var(--font-sans)', fontSize: '17px',
    padding: '12px 0', outline: 'none', width: '100%',
    transition: 'border-color 180ms var(--ease-out-cinema)',
    WebkitAppearance: 'none' as const,
  });

  const labelStyle: React.CSSProperties = {
    fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
    letterSpacing: '0.18em', textTransform: 'uppercase',
    color: 'var(--silk-400)', marginBottom: '10px', display: 'block',
  };

  return (
    <section
      ref={sectionRef}
      id="re-briefing"
      style={{
        background: 'var(--obsidian-1000)',
        padding: 'clamp(80px, 10vw, 128px) clamp(24px, 6vw, 96px)',
        borderTop: '1px solid var(--hairline)',
      }}
    >
      <div style={{
        maxWidth: '1440px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: '5fr 7fr',
        gap: 'clamp(48px, 7vw, 96px)',
      }}>

        <div ref={leftRef} style={{ opacity: 0 }}>
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
            display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '28px',
          }}>
            <span style={{ width: '24px', height: '1px', background: 'var(--brass-400)' }} />
            <span ref={eyebrowRef}>Briefing · By Invitation</span>
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 300,
            fontSize: 'clamp(36px, 4.5vw, 56px)',
            lineHeight: 1.05, letterSpacing: '-0.025em', color: 'var(--silk-100)', marginBottom: '28px',
          }}>
            Request a<br />Private Briefing.
          </h2>

          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.75,
            color: 'var(--silk-300)', maxWidth: '40ch', marginBottom: '40px',
          }}>
            One of our senior partners will respond within 48 hours with the
            2026 Commercial ROI Forecast and a calendar of in-person briefings
            in your jurisdiction.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              ['01', 'Confidential by default.'],
              ['02', '2026 ROI Forecast included.'],
              ['03', 'No mailing list. No follow-up unless requested.'],
            ].map(([n, t]) => (
              <div key={n} style={{ display: 'flex', gap: '16px', alignItems: 'baseline' }}>
                <span style={{
                  fontFamily: 'var(--font-mono)', fontSize: '11px',
                  color: 'var(--brass-400)', letterSpacing: '0.08em', flexShrink: 0,
                }}>{n}</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'var(--silk-300)' }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        <div ref={rightRef} style={{ opacity: 0 }}>
          {!submitted ? (
            <div style={{
              background: 'var(--obsidian-700)', borderRadius: '2px',
              boxShadow: 'var(--shadow-inset-hairline), var(--shadow-3)',
              padding: 'clamp(40px, 5vw, 64px)',
              display: 'flex', flexDirection: 'column', gap: '36px',
            }}>
              <div>
                <label style={labelStyle}>Full Name</label>
                <input
                  style={fieldStyle('name')}
                  placeholder="Mr. A. Vasudev"
                  onFocus={() => setFocus('name')} onBlur={() => setFocus(null)}
                  value={vals.name}
                  onChange={e => setVals({ ...vals, name: e.target.value })}
                />
              </div>

              <div>
                <label style={labelStyle}>Business Email</label>
                <input
                  type="email"
                  style={fieldStyle('email')}
                  placeholder="ascendant@office.in"
                  onFocus={() => setFocus('email')} onBlur={() => setFocus(null)}
                  value={vals.email}
                  onChange={e => setVals({ ...vals, email: e.target.value })}
                />
              </div>

              <div>
                <label style={labelStyle}>Investment Bracket</label>
                <select
                  style={{ ...fieldStyle('bracket'), cursor: 'pointer' }}
                  onFocus={() => setFocus('bracket')} onBlur={() => setFocus(null)}
                  value={vals.bracket}
                  onChange={e => setVals({ ...vals, bracket: e.target.value })}
                >
                  {BRACKETS.map(b => (
                    <option key={b} style={{ background: 'var(--obsidian-700)', color: 'var(--silk-100)' }}>{b}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--silk-500)', letterSpacing: '0.08em' }}>
                  ENCRYPTED · NEVER SHARED
                </span>
                <Button variant="primary" onClick={() => setSubmitted(true)} icon="arrow">
                  Submit
                </Button>
              </div>
            </div>
          ) : (
            <div style={{
              background: 'var(--obsidian-700)', borderRadius: '2px',
              boxShadow: 'var(--shadow-inset-hairline), var(--shadow-3)',
              padding: 'clamp(48px, 6vw, 80px) clamp(40px, 5vw, 64px)',
              display: 'flex', flexDirection: 'column', gap: '20px',
              justifyContent: 'center', minHeight: '380px',
            }}>
              <div style={{
                fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
                letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
                display: 'inline-flex', alignItems: 'center', gap: '12px',
              }}>
                <span style={{ width: '24px', height: '1px', background: 'var(--brass-400)' }} />
                Received · Reference 48-3K-MMXXVI
              </div>

              <h3 style={{
                fontFamily: 'var(--font-display)', fontWeight: 300,
                fontSize: 'clamp(28px, 3vw, 40px)',
                lineHeight: 1.1, color: 'var(--silk-100)', letterSpacing: '-0.02em',
              }}>
                The briefing is being prepared.
              </h3>

              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', color: 'var(--silk-300)', lineHeight: 1.65 }}>
                A senior partner will write to {vals.email || 'you'} within 48 hours.
                The 2026 ROI Forecast is attached to that correspondence.
              </p>

              <button
                onClick={() => setSubmitted(false)}
                style={{
                  alignSelf: 'flex-start', marginTop: '8px',
                  fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500,
                  letterSpacing: '0.18em', textTransform: 'uppercase',
                  color: 'var(--silk-400)', background: 'transparent', border: 'none',
                  borderBottom: '1px solid var(--hairline-brass)',
                  padding: '8px 0', cursor: 'pointer',
                  transition: 'color 180ms var(--ease-out-cinema)',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--brass-400)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--silk-400)'; }}
              >
                Begin a new briefing
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
