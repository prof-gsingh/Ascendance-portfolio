'use client';
import { Reveal } from '../primitives/Reveal';
import { Eyebrow } from '../primitives/Eyebrow';

const PRINCIPLES = [
  ['01', 'Pathways, not products', 'Every counselling begins with the student, not the catalogue.'],
  ['02', 'India-anchored, globally-routed', 'Foundation programmes in India transfer credits into 500+ partner universities abroad.'],
  ['03', 'Two sides of the bridge', 'We work with the students arriving, and the universities welcoming them.'],
  ['04', 'Outcome over enrolment', 'Engagement does not end at acceptance; we steward the visa, accommodation, arrival, and first-year settling.'],
] as const;

export function EDMandate() {
  return (
    <section style={{ background: 'var(--obsidian-1000)', padding: '160px 48px', borderTop: '1px solid var(--hairline)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '96px', alignItems: 'start' }}>
          <Reveal>
            <Eyebrow>The Mandate</Eyebrow>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(56px, 6.5vw, 104px)', lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)', margin: '24px 0 48px', maxWidth: '12ch' }}>
              Education<br />has no<br />passport.
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15.5px', lineHeight: 1.75, color: 'var(--silk-300)', maxWidth: '46ch', marginBottom: '40px' }}>
              Ascendance Education was founded on a single observation - the talent is global, the institutions are global, but the
              pathways between them are still local, fragmented, and expensive to navigate alone. We exist to close that gap.
            </p>
            <blockquote style={{
              margin: 0, padding: '24px 0 0', borderTop: '1px solid var(--hairline-strong)',
              fontFamily: 'var(--font-display)', fontSize: '24px', fontStyle: 'italic', fontWeight: 400,
              lineHeight: 1.4, color: 'var(--silk-100)', letterSpacing: '-0.005em', maxWidth: '46ch',
            }}>
              "For the student who is unsure or constrained, we built a pathway that begins in India and finishes in the country
              of their choice. For the university that is ready, we built the bridge into India. For the founder, the doctor,
              and the global student, we built four programmes."
              <footer style={{ marginTop: '20px', fontFamily: 'var(--font-sans)', fontStyle: 'normal', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)' }}>Dean · Ascendance Education</footer>
            </blockquote>
          </Reveal>

          <div>
            {PRINCIPLES.map(([n, label, desc], i) => (
              <Reveal key={n} delay={i * 100}>
                <div style={{
                  display: 'grid', gridTemplateColumns: '64px 1fr', gap: '32px', padding: '40px 0',
                  borderTop: i === 0 ? '1px solid var(--hairline-strong)' : '1px solid var(--hairline)',
                  borderBottom: i === 3 ? '1px solid var(--hairline-strong)' : 'none', alignItems: 'baseline',
                }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 500, color: 'var(--brass-400)', letterSpacing: '0.18em' }}>{n}</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '36px', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--silk-100)' }}>{label}.</div>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: 1.7, color: 'var(--silk-400)', margin: '14px 0 0', maxWidth: '52ch' }}>{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
