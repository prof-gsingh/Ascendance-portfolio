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

const PRACTICES = [
  { roman: 'I',    name: 'Insurance Architecture', body: 'Term, whole, ULIP, key-person, indemnity. Architected as a system, not a product list.' },
  { roman: 'II',   name: 'Financial Planning',     body: 'Cash-flow, tax, milestone, contingency. Plans are written documents, not slide decks.' },
  { roman: 'III',  name: 'Wealth Creation',        body: "Compounding strategies tuned to the principal's horizon and risk tolerance. Honest about what the market cannot do." },
  { roman: 'IV',   name: 'Investments',            body: 'Direct equity, debt, alternatives, and structured products. Counterparty diligence is in-house.' },
  { roman: 'V',    name: 'Financial Forecasting',  body: '3-year, 5-year, and 10-year forecasts under three macro scenarios. Updated quarterly.' },
  { roman: 'VI',   name: 'Portfolio Management',   body: 'Discretionary and non-discretionary mandates. Reported with the line-item discipline of an audit.' },
  { roman: 'VII',  name: 'Loans & Debt Advisory',  body: 'Sourcing, structuring, and refinancing - for principals, businesses, and family offices.' },
  { roman: 'VIII', name: 'Equity Advisory',        body: 'Private placements, secondary sales, ESOP liquidity, exit structuring.' },
  { roman: 'IX',   name: 'Legal & Due Diligence',  body: 'Title, contract, regulatory, and counterparty diligence. In-house counsel, not outsourced.' },
];

export function WCPractice() {
  const r0 = useReveal(); const r1 = useReveal(); const r2 = useReveal(120); const r3 = useReveal(); const r4 = useReveal();
  return (
    <section className="wc-ink-section" id="practice" style={{ padding: 'clamp(96px, 12vw, 160px) clamp(32px, 6vw, 96px)', paddingBottom: 0 }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div ref={r0} className="io-reveal" style={{ marginBottom: '72px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brass-400)' }}>§ 02 · The Practice</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '96px', alignItems: 'start', marginBottom: '96px' }}>
          <div ref={r1} className="io-reveal">
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-400)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ width: '28px', height: '1px', background: 'var(--silk-500)', display: 'inline-block' }}/>Disciplines
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: '24px 0 0' }}>
              Nine disciplines.<br/>Every one<br/><em style={{ fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300 }}>written down.</em>
            </h2>
          </div>
          <div ref={r2} className="io-reveal" style={{ alignSelf: 'end' }}>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: 0, maxWidth: '48ch' }}>
              Each discipline is held by a partner-in-charge. Each has a written brief - a short document we send to engaged principals on request. None are sold piecemeal.
            </p>
            <div style={{ marginTop: '28px' }}>
              <button style={{
                fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase',
                background: 'transparent', border: 'none', padding: '4px 0', borderBottom: '1px solid var(--hairline-brass)',
                color: 'var(--brass-400)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px',
                transition: 'color 220ms var(--ease-out-cinema)',
              }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--brass-300)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--brass-400)')}
              >
                Read the disciplines brief <span style={{ display: 'inline-block', transition: 'transform 240ms var(--ease-out-cinema)' }}>→</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3×3 grid */}
        <div ref={r3} className="io-reveal">
          <div className="wc-practice-grid" style={{ borderTop: '1px solid var(--hairline-strong)', borderLeft: '1px solid var(--hairline-strong)' }}>
            {PRACTICES.map(p => (
              <div className="wc-practice-cell" key={p.roman}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--brass-400)' }}>{p.roman}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)' }}>§ {String(PRACTICES.indexOf(p) + 1).padStart(3, '0')}</span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '30px', lineHeight: 1.1, color: 'var(--silk-100)', margin: 0, letterSpacing: '-0.01em' }}>{p.name}</h3>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: 1.65, color: 'var(--silk-300)', margin: 0, flex: 1 }}>{p.body}</p>
                <a href="#wc-consultation" style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)', borderBottom: '1px solid var(--hairline-brass)', alignSelf: 'flex-start', paddingBottom: '3px', textDecoration: 'none', transition: 'color 180ms' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--brass-300)')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--brass-400)')}
                >
                  Read the Brief →
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Practice imagery - three plates */}
        <div ref={r4} className="io-reveal" style={{ marginTop: '96px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '1px', background: 'var(--hairline-strong)' }}>
            {[
              { src: '/images/wc-practice-diligence.jpg', label: 'Counterparty Diligence', plate: 'V', ratio: '16/9' },
              { src: '/images/wc-practice-instruments.jpg', label: 'Instrument Review', plate: 'VI', ratio: '4/5' },
              { src: '/images/wc-practice-recalibration.jpg', label: 'Quarterly Recalibration', plate: 'VII', ratio: '4/5' },
            ].map((p, i) => (
              <div key={i} style={{ position: 'relative', aspectRatio: p.ratio, overflow: 'hidden', background: 'var(--obsidian-700)' }}>
                <img src={p.src} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.4) brightness(0.7) contrast(1.05)' }}/>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(10,10,10,0.9) 100%)' }}/>
                <div style={{ position: 'absolute', top: '20px', left: '24px', right: '24px', display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', color: 'var(--brass-400)', textTransform: 'uppercase' }}>· Plate {p.plate} ·</span>
                </div>
                <div style={{ position: 'absolute', bottom: '24px', left: '24px', right: '24px', fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: i === 0 ? '28px' : '20px', color: 'var(--silk-100)', letterSpacing: '-0.01em', fontStyle: 'italic', lineHeight: 1.15 }}>{p.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
