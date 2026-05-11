'use client';
import { Reveal } from '../primitives/Reveal';
import { SectionMarker } from '../primitives/SectionMarker';
import { Eyebrow } from '../primitives/Eyebrow';

const ITEMS = [
  ['01', 'Sovereignty',  'Capital under one accountable structure. The principal signs once.'],
  ['02', 'Specificity',  'Every rupee, dollar, and credit hour tracked to a contractual milestone.'],
  ['03', 'Selectivity',  'Engagements are by invitation, not solicitation.'],
  ['04', 'Stewardship',  'Multi-generational horizon by default.'],
] as const;

export function HomeMandate() {
  return (
    <section id="mandate" style={{ background: 'var(--obsidian-1000)', padding: '160px 48px 128px', borderTop: '1px solid var(--hairline)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <Reveal><SectionMarker>§ 01 · The Mandate</SectionMarker></Reveal>
        <div style={{ marginTop: '96px', display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '128px', alignItems: 'start' }}>
          <Reveal>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)' }}>The Mandate</div>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(56px, 6.5vw, 88px)',
              lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)', margin: '24px 0 40px', maxWidth: '12ch',
            }}>
              We are not<br />a firm.<br /><span style={{ color: 'var(--silk-300)' }}>We are a<br />structure.</span>
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15.5px', lineHeight: 1.75, color: 'var(--silk-300)', maxWidth: '46ch' }}>
              Ascendance was built to consolidate the four exercises high-net-worth and institutional capital must
              perform - <em style={{ color: 'var(--silk-100)', fontStyle: 'italic' }}>acquire, deploy, protect, transfer</em> - under one accountable signature,
              eliminating the fragmentation between brokers, advisors, lawyers, managers, and consultants that
              quietly costs more than markets ever do.
            </p>
            <blockquote style={{
              margin: '56px 0 0', padding: '32px 0 32px 32px', borderLeft: '1px solid var(--hairline-brass)',
              fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400, fontSize: '24px',
              lineHeight: 1.4, color: 'var(--silk-100)', maxWidth: '40ch', letterSpacing: '-0.01em',
            }}>
              "Capital should never have to ask where it is. The principal should be able to see it - in steel,
              in equity, in clearance, in classrooms."
              <footer style={{
                marginTop: '24px', fontFamily: 'var(--font-sans)', fontStyle: 'normal', fontSize: '10px',
                fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-500)',
              }}>Founder · Ascendance Group</footer>
            </blockquote>
          </Reveal>

          <div>
            {ITEMS.map(([n, label, desc], i) => (
              <Reveal key={n} delay={i * 80}>
                <div style={{
                  display: 'grid', gridTemplateColumns: '64px 1fr', gap: '32px', padding: '36px 0',
                  borderTop: i === 0 ? '1px solid var(--hairline-strong)' : '1px solid var(--hairline)',
                  borderBottom: i === ITEMS.length - 1 ? '1px solid var(--hairline-strong)' : 'none',
                  alignItems: 'baseline',
                }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 500, color: 'var(--brass-400)', letterSpacing: '0.18em' }}>{n}</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '36px', lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--silk-100)' }}>{label}.</div>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: '16px 0 0', maxWidth: '52ch' }}>{desc}</p>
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
