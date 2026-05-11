'use client';
import { useRef, useEffect } from 'react';

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { setTimeout(() => el.classList.add('in'), delay); obs.disconnect(); } });
    }, { threshold: 0.12 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const STAGES = [
  { roman: 'I',   stage: 'Wealth Building',      concern: 'Accumulation, tax efficiency, first-home',          rx: 'Plan + insurance + automated investments',           horizon: '5–10 yr',   min: '$250K+ AUM' },
  { roman: 'II',  stage: 'Wealth Consolidation', concern: 'Asset diversification, debt structuring',           rx: 'Portfolio rebuild + debt advisory',                  horizon: '3–7 yr',    min: '$1M+ AUM' },
  { roman: 'III', stage: 'Wealth Preservation',  concern: 'Drawdown protection, tax, succession',             rx: 'Insurance architecture + trust structures',          horizon: '5–15 yr',   min: '$5M+ AUM' },
  { roman: 'IV',  stage: 'Wealth Transfer',      concern: 'Inheritance, succession, philanthropy',             rx: 'Estate plan + legal + legacy structures',            horizon: 'Multi-gen', min: '$10M+ AUM' },
  { roman: 'V',   stage: 'Wealth Diversion',     concern: 'Liquidity event, exit, post-sale deployment',       rx: 'Examination + multi-instrument deployment',          horizon: '3–10 yr',   min: '$5M+ AUM' },
];

export function WCDiagnostic() {
  const r0 = useReveal(); const r1 = useReveal(); const r2 = useReveal(120); const r3 = useReveal(); const r4 = useReveal();
  return (
    <section className="wc-ink-section" id="diagnostic" style={{ padding: '0 clamp(32px, 6vw, 96px) clamp(96px, 12vw, 160px)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div ref={r0} className="io-reveal" style={{ marginBottom: '72px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brass-400)' }}>§ 03 · The Diagnostic</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '96px', marginBottom: '72px', alignItems: 'start' }}>
          <div ref={r1} className="io-reveal">
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-400)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ width: '28px', height: '1px', background: 'var(--silk-500)', display: 'inline-block' }}/>The Matrix
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: '24px 0 0' }}>
              What we examine,<br/>by <em style={{ fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300 }}>stage</em><br/>of wealth.
            </h2>
          </div>
          <div ref={r2} className="io-reveal" style={{ alignSelf: 'end' }}>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: 0, maxWidth: '48ch' }}>
              The questions change with the stage. The instruments change with the questions. Below is a condensed view of where most engagements begin.
            </p>
          </div>
        </div>
        <div ref={r3} className="io-reveal">
          <div className="wc-diagnostic-scroll">
            <table className="wc-diagnostic-table" style={{ minWidth: '1080px' }}>
              <thead>
                <tr>
                  <th style={{ width: '24%' }}>Stage</th>
                  <th style={{ width: '24%' }}>Principal Concern</th>
                  <th style={{ width: '26%' }}>Our Prescription</th>
                  <th style={{ width: '12%' }}>Horizon</th>
                  <th style={{ width: '14%' }}>Min. Engagement</th>
                </tr>
              </thead>
              <tbody>
                {STAGES.map(s => (
                  <tr key={s.roman}>
                    <td>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--brass-400)', display: 'block', marginBottom: '8px' }}>{s.roman}</span>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '22px', color: 'var(--silk-100)', letterSpacing: '-0.01em', lineHeight: 1.2 }}>{s.stage}</span>
                    </td>
                    <td><p style={{ margin: 0, fontSize: '14px', color: 'var(--silk-300)', lineHeight: 1.6, maxWidth: '28ch' }}>{s.concern}</p></td>
                    <td><p style={{ margin: 0, fontSize: '14px', color: 'var(--silk-300)', lineHeight: 1.6, maxWidth: '28ch' }}>{s.rx}</p></td>
                    <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--silk-200)', letterSpacing: '0.04em' }}>{s.horizon}</span></td>
                    <td><span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--silk-200)', letterSpacing: '0.04em' }}>{s.min}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div ref={r4} className="io-reveal" style={{ marginTop: '56px', display: 'flex', justifyContent: 'flex-end' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>
            Figures are illustrative · Engagement minimums recalibrated annually
          </span>
        </div>
      </div>
    </section>
  );
}
