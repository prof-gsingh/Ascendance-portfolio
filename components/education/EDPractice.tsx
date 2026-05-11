'use client';
import { Reveal } from '../primitives/Reveal';
import { SectionMarker } from '../primitives/SectionMarker';

const ROWS = [
  ['01', 'University & Course Selection', 'Mentor-led identification of the right course, university, and destination country, calibrated to the student\'s profile, financials, and ambition.'],
  ['02', 'Foundation Programme (India)', '4–9 month foundation in India with credits transferable to second year of a foreign university.'],
  ['03', 'Standardised Test Guidance', 'GRE, GMAT, TOEFL, IELTS preparation aligned to the destination\'s admission frame.'],
  ['04', 'Application & Admissions', 'Essays, recommendations, transcripts, portfolio assembly, deadline management.'],
  ['05', 'Financial Counselling', 'Tuition forecasting, scholarships, loan advisory, foreign exchange and remittance.'],
  ['06', 'Visa & Immigration', 'End-to-end visa documentation, interview preparation, immigration counsel.'],
  ['07', 'Accommodation & Arrival', 'Housing identification, lease support, airport-to-campus arrival assistance.'],
  ['08', 'Career & Internship Pathway', 'Last-year professional training, internship placement, post-study work-permit guidance.'],
] as const;

export function EDPractice() {
  return (
    <section id="practice" style={{ background: 'var(--obsidian-900)', padding: '160px 48px', borderTop: '1px solid var(--hairline)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <Reveal><SectionMarker>§ 01 · The Practice</SectionMarker></Reveal>
        <Reveal delay={120}>
          <div style={{ marginTop: '64px', display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '96px', alignItems: 'start' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(48px, 6vw, 88px)', lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)', margin: 0, maxWidth: '12ch' }}>
              What we do<br />when a student<br />walks in.
            </h2>
            <div>
              {ROWS.map(([n, label, desc], i) => (
                <Reveal key={n} delay={i * 60}>
                  <div style={{
                    display: 'grid', gridTemplateColumns: '64px 1fr', gap: '32px', padding: '24px 0',
                    borderTop: i === 0 ? '1px solid var(--hairline-strong)' : '1px solid var(--hairline)',
                    borderBottom: i === ROWS.length - 1 ? '1px solid var(--hairline-strong)' : 'none', alignItems: 'baseline',
                  }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 500, color: 'var(--brass-400)', letterSpacing: '0.18em' }}>{n}</div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '26px', lineHeight: 1.15, letterSpacing: '-0.015em', color: 'var(--silk-100)' }}>{label}</div>
                      <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13.5px', lineHeight: 1.7, color: 'var(--silk-400)', margin: '10px 0 0', maxWidth: '64ch' }}>{desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
              <div style={{ marginTop: '40px', fontFamily: 'var(--font-display)', fontSize: '20px', fontStyle: 'italic', color: 'var(--silk-300)', lineHeight: 1.5 }}>
                Every counselling is led by a senior mentor, not a sales agent. The student is matched to the mentor, not to a quota.
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
