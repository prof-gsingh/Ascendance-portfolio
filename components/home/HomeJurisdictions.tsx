'use client';
import { Reveal } from '../primitives/Reveal';
import { SectionMarker } from '../primitives/SectionMarker';

const JURIS = [
  ['I',   'India',                'IND', ['Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad', 'Pune', 'Chennai'], 'RERA-compliant. SEBI-registered advisory. AICTE-aligned.'],
  ['II',  'United Arab Emirates', 'ARE', ['Dubai (DIFC, Downtown, Marina)', 'Abu Dhabi'],                      'DFSA-frame engagements.'],
  ['III', 'United Kingdom',       'GBR', ['London (City, Mayfair, Canary Wharf)'],                              'FCA-aligned where applicable.'],
  ['IV',  'Singapore',            'SGP', ['Singapore (CBD, Marina Bay)'],                                       'MAS-frame engagements.'],
  ['V',   'United States',        'USA', ['New York', 'Miami', 'Los Angeles', 'San Francisco'],                 'Through partnered counsel.'],
] as const;

const COORDS: Record<string, {x: number; y: number}> = {
  India: { x: 700, y: 230 }, 'United Arab Emirates': { x: 605, y: 230 },
  'United Kingdom': { x: 488, y: 130 }, Singapore: { x: 770, y: 290 }, 'United States': { x: 230, y: 200 },
};

function WorldMap() {
  return (
    <svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid meet"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.18, pointerEvents: 'none' }}>
      <defs>
        <radialGradient id="dot-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D4B97E" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#D4B97E" stopOpacity="0" />
        </radialGradient>
      </defs>
      {[100, 200, 250, 300, 400].map(y => <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="rgba(245,243,238,0.06)" strokeDasharray="2 6" />)}
      {[150, 300, 450, 600, 750, 900].map(x => <line key={x} x1={x} y1="0" x2={x} y2="500" stroke="rgba(245,243,238,0.06)" strokeDasharray="2 6" />)}
      {Array.from({ length: 1200 }).map((_, i) => {
        const zone = i % 5;
        let cx, cy;
        if (zone === 0) { cx = 180 + (i * 17) % 220; cy = 130 + (i * 31) % 260; }
        else if (zone === 1) { cx = 460 + (i * 23) % 110; cy = 100 + (i * 19) % 200; }
        else if (zone === 2) { cx = 580 + (i * 29) % 200; cy = 200 + (i * 13) % 200; }
        else if (zone === 3) { cx = 750 + (i * 11) % 70; cy = 280 + (i * 17) % 60; }
        else { cx = 200 + (i * 41) % 160; cy = 160 + (i * 7) % 240; }
        return <circle key={i} cx={cx} cy={cy} r="0.7" fill="rgba(245,243,238,0.55)" />;
      })}
      {Object.entries(COORDS).map(([k, c]) => (
        <g key={k}>
          <circle cx={c.x} cy={c.y} r="14" fill="url(#dot-glow)" />
          <circle cx={c.x} cy={c.y} r="3" fill="#D4B97E" />
          <circle cx={c.x} cy={c.y} r="10" fill="none" stroke="#D4B97E" strokeWidth="0.6" strokeOpacity="0.5" />
        </g>
      ))}
    </svg>
  );
}

export function HomeJurisdictions() {
  return (
    <section id="jurisdictions" style={{ background: 'var(--obsidian-900)', padding: '160px 48px', borderTop: '1px solid var(--hairline)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', position: 'relative' }}>
        <Reveal><SectionMarker>§ 04 · Jurisdictions</SectionMarker></Reveal>
        <Reveal delay={100}>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(52px, 6vw, 80px)',
            lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)',
            margin: '88px auto 80px', maxWidth: '14ch', textAlign: 'center',
          }}>
            Five jurisdictions.<br /><span style={{ color: 'var(--silk-300)' }}>One operating standard.</span>
          </h2>
        </Reveal>
        <div style={{ position: 'relative', padding: '64px 0 32px', minHeight: '420px' }}>
          <WorldMap />
          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '24px' }}>
            {JURIS.map(([rom, name, iso, cities, note], i) => (
              <Reveal key={iso} delay={i * 100}>
                <div style={{
                  background: 'rgba(16,18,22,0.65)', border: '1px solid var(--hairline)',
                  backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                  padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: '12px',
                  minHeight: '320px', boxShadow: 'var(--shadow-inset-hairline)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400, fontSize: '32px', color: 'var(--brass-400)', letterSpacing: '0.02em' }}>{rom}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)' }}>{iso}</span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '24px', lineHeight: 1.1, color: 'var(--silk-100)', letterSpacing: '-0.01em', marginTop: '4px' }}>{name}</div>
                  <div style={{ height: '1px', background: 'var(--hairline)', margin: '8px 0' }} />
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '11.5px', lineHeight: 1.7, color: 'var(--silk-300)', letterSpacing: '0.01em' }}>
                    {(cities as readonly string[]).map(c => <div key={c}>{c}</div>)}
                  </div>
                  <div style={{ flex: 1 }} />
                  <div style={{ fontFamily: 'var(--font-sans)', fontStyle: 'italic', fontSize: '11px', lineHeight: 1.6, color: 'var(--silk-400)', borderTop: '1px solid var(--hairline)', paddingTop: '12px' }}>{note}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
