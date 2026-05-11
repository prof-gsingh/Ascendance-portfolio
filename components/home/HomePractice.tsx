'use client';
import { useState } from 'react';
import { Reveal } from '../primitives/Reveal';
import { SectionMarker } from '../primitives/SectionMarker';
import { Eyebrow } from '../primitives/Eyebrow';

const PRACTICES = [
  ['01', 'Real Estate Acquisition & Land Assembly', 'Real Estate'],
  ['02', 'Construction & Project Delivery', 'Real Estate'],
  ['03', 'Rentals & Tenancy Structuring', 'Real Estate'],
  ['04', 'Insurance Architecture', 'Wealth Clinic'],
  ['05', 'Financial Planning', 'Wealth Clinic'],
  ['06', 'Wealth Creation', 'Wealth Clinic'],
  ['07', 'Investments', 'Wealth Clinic'],
  ['08', 'Financial Forecasting', 'Wealth Clinic'],
  ['09', 'Portfolio Management', 'Wealth Clinic'],
  ['10', 'Loans & Debt Advisory', 'Wealth Clinic'],
  ['11', 'Equity Advisory', 'Wealth Clinic'],
  ['12', 'Legal & Due Diligence', 'Wealth Clinic'],
  ['13', 'Study Abroad Counselling', 'Education'],
  ['14', 'Foundation Programmes (India + transfer)', 'Education'],
  ['15', 'Foreign University Market Entry (India)', 'Education'],
  ['16', 'Global US High School Diploma', 'Education'],
  ['17', 'Medical Programmes (Europe)', 'Education'],
  ['18', 'Global Founders Programme', 'Education'],
] as const;

const DIV_COLOR: Record<string, string> = {
  'Real Estate': 'var(--brass-400)',
  'Wealth Clinic': 'var(--platinum-300)',
  'Education': 'var(--silk-200)',
};

export function HomePractice() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <section id="practice" style={{ background: 'var(--obsidian-1000)', padding: '160px 48px', borderTop: '1px solid var(--hairline)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <Reveal><SectionMarker>§ 03 · The Practice</SectionMarker></Reveal>
        <div style={{ marginTop: '96px', display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '128px', alignItems: 'start' }}>
          <Reveal>
            <Eyebrow>The Practice</Eyebrow>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(52px, 6vw, 80px)',
              lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)', margin: '24px 0 40px', maxWidth: '12ch',
            }}>
              Eighteen practices.<br /><span style={{ color: 'var(--silk-300)' }}>One accountable line.</span>
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.75, color: 'var(--silk-300)', maxWidth: '42ch' }}>
              Held internally - never outsourced, never sub-contracted to a name the principal cannot verify.
              Each practice maps to a single signing partner whose name appears on every document.
            </p>
            <div style={{ marginTop: '56px', display: 'inline-flex', flexDirection: 'column', gap: '16px', padding: '24px 0', borderTop: '1px solid var(--hairline-strong)', borderBottom: '1px solid var(--hairline-strong)' }}>
              {[['Real Estate', '03', 'var(--brass-400)'], ['Wealth Clinic', '09', 'var(--platinum-300)'], ['Education', '06', 'var(--silk-200)']].map(([name, count, color]) => (
                <div key={name} style={{ display: 'flex', justifyContent: 'space-between', gap: '40px', fontFamily: 'var(--font-sans)', fontSize: '12.5px', letterSpacing: '0.05em', color: 'var(--silk-300)' }}>
                  <span style={{ display: 'inline-flex', gap: '12px', alignItems: 'center' }}>
                    <span style={{ width: 6, height: 6, background: color, borderRadius: 0, flexShrink: 0 }} />
                    {name}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--silk-100)' }}>{count}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div>
            {PRACTICES.map(([n, label, division], i) => {
              const isHov = hover === n;
              return (
                <div key={n}
                  onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(null)}
                  style={{
                    display: 'grid', gridTemplateColumns: '48px 1fr 180px', gap: '24px', padding: '20px 0',
                    borderTop: i === 0 ? '1px solid var(--hairline-strong)' : '1px solid var(--hairline)',
                    borderBottom: i === PRACTICES.length - 1 ? '1px solid var(--hairline-strong)' : 'none',
                    alignItems: 'center', cursor: 'default',
                    background: isHov ? 'rgba(212,185,126,0.03)' : 'transparent',
                    transition: 'background 220ms var(--ease-out-cinema)',
                  }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: isHov ? 'var(--brass-400)' : 'var(--silk-500)', letterSpacing: '0.18em', transition: 'color 180ms var(--ease-out-cinema)' }}>{n}</span>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '15.5px', fontWeight: 400, color: isHov ? 'var(--silk-100)' : 'var(--silk-200)', letterSpacing: '-0.005em', transition: 'color 180ms var(--ease-out-cinema)' }}>{label}</span>
                  <span style={{
                    justifySelf: 'end', fontFamily: 'var(--font-sans)', fontSize: '9.5px', fontWeight: 500,
                    letterSpacing: '0.22em', textTransform: 'uppercase', color: DIV_COLOR[division], opacity: 0.85,
                    border: '1px solid var(--hairline-strong)', padding: '6px 12px',
                    borderColor: isHov ? 'var(--hairline-brass)' : 'var(--hairline-strong)',
                    transition: 'border-color 180ms var(--ease-out-cinema)',
                  }}>{division}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
