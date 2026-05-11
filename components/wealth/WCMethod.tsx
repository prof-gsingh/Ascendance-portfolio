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

const METHOD = [
  { roman: 'I',   label: 'Examination', body: "A 90-day audit of the principal's full financial topography: assets, liabilities, exposures, tax posture, succession structures, insurance gaps. No engagement begins without it." },
  { roman: 'II',  label: 'Diagnosis',   body: 'A written assessment, signed by the partner-in-charge, identifying the three to five exposures that matter and the three to five opportunities that compound. Plain-English. No jargon shield.' },
  { roman: 'III', label: 'Prescription', body: 'A multi-year plan with milestones, instruments, counterparties, and exit triggers. Each line item has an owner and a date.' },
  { roman: 'IV',  label: 'Stewardship', body: 'Quarterly review, annual recalibration, and a 24-hour incident line. The clinic does not close after the prescription is written.' },
];

export function WCMethod() {
  const r0 = useReveal(); const r1 = useReveal(); const r2 = useReveal(120);
  const rImg = useReveal();
  return (
    <>
      <section style={{ padding: 'clamp(96px, 12vw, 160px) clamp(32px, 6vw, 96px)', background: 'var(--obsidian-1000)', position: 'relative' }} id="method">
        <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
          <div ref={r0} className="io-reveal" style={{ marginBottom: '72px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brass-400)' }}>§ 01 · The Method</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '96px', alignItems: 'start' }}>
            <div ref={r1} className="io-reveal">
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-400)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
                <span style={{ width: '28px', height: '1px', background: 'var(--silk-500)', display: 'inline-block' }}/>The Sequence
              </span>
              <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: '24px 0 0' }}>
                Four movements.<br/>Always in<br/><em style={{ fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300 }}>sequence.</em>
              </h2>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: '36px 0 0', maxWidth: '48ch' }}>
                No prescription is written without an examination. No portfolio is managed without a diagnosis. No legacy is structured without stewardship.
              </p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 300, fontStyle: 'italic', lineHeight: 1.4, color: 'var(--silk-200)', margin: '18px 0 0', maxWidth: '48ch' }}>
                The sequence is the method.
              </p>
              <div style={{ marginTop: '56px', padding: '24px 0', borderTop: '1px solid var(--hairline)', borderBottom: '1px solid var(--hairline)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '24px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>Engagement window</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--brass-400)', textTransform: 'uppercase' }}>90 D · ∞</span>
                </div>
              </div>
            </div>
            <div ref={r2} className="io-reveal">
              {METHOD.map(m => (
                <div className="wc-method-card" key={m.roman}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '44px', lineHeight: 1, color: 'var(--brass-400)', letterSpacing: '0.04em' }}>{m.roman}</div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-100)', marginBottom: '14px' }}>{m.label}</div>
                    <p style={{ fontFamily: 'var(--font-sans)', color: 'var(--silk-300)', fontSize: '15px', lineHeight: 1.7, maxWidth: '60ch', margin: 0 }}>{m.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Imagery strip */}
      <section style={{ background: 'var(--obsidian-1000)', borderTop: '1px solid var(--hairline)', borderBottom: '1px solid var(--hairline)' }}>
        <div ref={rImg} className="io-reveal" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'var(--hairline-strong)' }}>
          {[
            { src: '/images/wc-method-examination.jpg', label: 'Examination', plate: 'I' },
            { src: '/images/wc-method-diagnosis.jpg', label: 'Diagnosis', plate: 'II' },
            { src: '/images/wc-method-stewardship.jpg', label: 'Stewardship', plate: 'III' },
          ].map((p, i) => (
            <div key={i} style={{ position: 'relative', aspectRatio: '4/5', background: 'var(--obsidian-900)', overflow: 'hidden' }}>
              <img src={p.src} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.5) brightness(0.65) contrast(1.05)' }}/>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 50%, rgba(10,10,10,0.92) 100%)' }}/>
              <div style={{ position: 'absolute', top: '24px', left: '28px', right: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', color: 'var(--brass-400)', textTransform: 'uppercase' }}>· Plate {p.plate} ·</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-300)', textTransform: 'uppercase' }}>§ {String(i+1).padStart(3,'0')}</span>
              </div>
              <div style={{ position: 'absolute', bottom: '28px', left: '28px', right: '28px', fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '32px', color: 'var(--silk-100)', letterSpacing: '-0.01em', fontStyle: 'italic' }}>{p.label}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
