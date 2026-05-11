'use client';
import Link from 'next/link';
import { AMark } from './primitives/AMark';

const PRACTICE_BY_DIVISION = [
  ['Real Estate', ['Acquisition & Land Assembly', 'Construction & Project Delivery', 'Rentals & Tenancy']],
  ['Wealth Clinic', ['Insurance Architecture', 'Financial Planning', 'Wealth Creation', 'Investments', 'Forecasting', 'Portfolio Management', 'Loans & Debt', 'Equity Advisory', 'Legal & Diligence']],
  ['Education', ['Study Abroad Counselling', 'Foundation Programmes', 'Foreign University Entry', 'US High School Diploma', 'Medical (Europe)', 'Global Founders']],
] as const;

export function Footer({ owner = 'Ascendance Group', onBriefing }: { owner?: string; onBriefing?: () => void }) {
  const colTitle: React.CSSProperties = {
    fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
    letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)', marginBottom: '24px',
  };
  const colLink: React.CSSProperties = {
    fontFamily: 'var(--font-sans)', fontSize: '12.5px', fontWeight: 400,
    color: 'var(--silk-300)', marginBottom: '12px',
    textDecoration: 'none', display: 'block', cursor: 'pointer', border: 'none',
    transition: 'color 180ms var(--ease-out-cinema)',
  };
  const subHeader: React.CSSProperties = {
    fontFamily: 'var(--font-sans)', fontSize: '9.5px', fontWeight: 500,
    letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-500)', margin: '20px 0 10px',
  };
  const hover = (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.color = 'var(--brass-400)'; };
  const leave = (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.color = 'var(--silk-300)'; };

  return (
    <footer style={{ background: 'var(--obsidian-1000)', borderTop: '1px solid var(--hairline)', padding: '96px 48px 28px' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1.4fr 1fr', gap: '64px', alignItems: 'start' }}>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <AMark size={32} />
              <span style={{
                fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 500,
                letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--silk-100)',
              }}>Ascendance</span>
            </div>
            <div style={{
              marginTop: '32px', fontFamily: 'var(--font-display)', fontSize: '34px',
              fontWeight: 300, lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--silk-100)',
            }}>Quietly held.<br />Carefully built.</div>
            <p style={{
              marginTop: '24px', fontFamily: 'var(--font-sans)', fontSize: '13px',
              lineHeight: 1.7, color: 'var(--silk-400)', maxWidth: '36ch',
            }}>
              A vertically-integrated platform for capital - real estate, wealth,
              education, advisory, clearance. Operated under one signature.
            </p>
            <div style={{
              marginTop: '32px', fontFamily: 'var(--font-mono)', fontSize: '10.5px',
              letterSpacing: '0.22em', color: 'var(--silk-500)',
            }}>IND · ARE · GBR · SGP · USA</div>
          </div>

          <div>
            <div style={colTitle}>The Divisions</div>
            <Link href="/real-estate" style={colLink} onMouseEnter={hover} onMouseLeave={leave}>Real Estate</Link>
            <Link href="/wealth" style={colLink} onMouseEnter={hover} onMouseLeave={leave}>Wealth Clinic</Link>
            <Link href="/education" style={colLink} onMouseEnter={hover} onMouseLeave={leave}>Education</Link>
          </div>

          <div>
            <div style={colTitle}>The Practice</div>
            {PRACTICE_BY_DIVISION.map(([div, items], idx) => (
              <div key={div}>
                <div style={{ ...subHeader, marginTop: idx === 0 ? 0 : '24px' }}>{div}</div>
                {items.map(t => (
                  <div key={t} style={{ ...colLink, fontSize: '12px', color: 'var(--silk-400)', marginBottom: '6px' }}>{t}</div>
                ))}
              </div>
            ))}
          </div>

          <div>
            <div style={colTitle}>Briefing</div>
            <span style={{ ...colLink, cursor: 'pointer' }} onClick={onBriefing} onMouseEnter={hover} onMouseLeave={leave}>Private Briefing</span>
            <a href="#" style={colLink} onMouseEnter={hover} onMouseLeave={leave}>2026 Outlook</a>
            <a href="#" style={colLink} onMouseEnter={hover} onMouseLeave={leave}>Investor Portal</a>
            <a href="#" style={colLink} onMouseEnter={hover} onMouseLeave={leave}>Press</a>
            <a href="#" style={colLink} onMouseEnter={hover} onMouseLeave={leave}>Contact</a>
          </div>
        </div>

        <div style={{
          marginTop: '80px', paddingTop: '24px', borderTop: '1px solid var(--hairline)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontFamily: 'var(--font-mono)', fontSize: '10px',
          letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase',
        }}>
          <span>EST · MMXXIV</span>
          <span>IND · ARE · GBR · SGP · USA</span>
          <span>© Ascendance {owner.replace('Ascendance ', '')}</span>
        </div>
      </div>
    </footer>
  );
}
