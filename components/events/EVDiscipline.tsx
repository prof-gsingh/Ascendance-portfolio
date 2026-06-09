'use client';
import { useRef, useEffect } from 'react';

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { setTimeout(() => el.classList.add('in'), delay); obs.disconnect(); } });
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const PILLARS = [
  { roman: 'I',   label: 'Conceived',  body: "Every event begins with a written brief — not a mood board, but a document that describes intent, guest, occasion, and outcome. The brief is the foundation." },
  { roman: 'II',  label: 'Designed',   body: "Theme, palette, spatial logic, vendor matrix — each element selected with the same discipline we bring to a portfolio or a property. Nothing arbitrary." },
  { roman: 'III', label: 'Produced',   body: "Day-of execution by a dedicated coordinator from the practice. One person accountable, one number to call, one standard to hold throughout." },
];

export function EVDiscipline() {
  const r0 = useReveal(); const r1 = useReveal(80); const r2 = useReveal(160);
  return (
    <section style={{ padding: 'clamp(96px, 12vw, 160px) clamp(32px, 6vw, 96px)', background: 'var(--obsidian-1000)' }} id="discipline">
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div ref={r0} className="io-reveal" style={{ marginBottom: '72px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brass-400)' }}>§ 01 · The Discipline</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '96px', alignItems: 'start' }}>
          <div ref={r1} className="io-reveal">
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-400)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ width: '28px', height: '1px', background: 'var(--silk-500)', display: 'inline-block' }} />Ascendance Events
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: '24px 0 0' }}>
              The art<br />of the<br /><em style={{ fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300 }}>occasion.</em>
            </h2>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 300, fontStyle: 'italic', lineHeight: 1.42, color: 'var(--silk-200)', margin: '40px 0 0', maxWidth: '38ch' }}>
              "An event is not produced. It is composed — and the difference is audible in every detail."
            </p>
            <div style={{ marginTop: '56px', padding: '24px 0', borderTop: '1px solid var(--hairline)', borderBottom: '1px solid var(--hairline)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '24px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>Since MMXIX · Division IV</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--brass-400)', textTransform: 'uppercase' }}>340+ Events</span>
              </div>
            </div>
          </div>

          <div ref={r2} className="io-reveal">
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: '0 0 24px', maxWidth: '54ch' }}>
              Ascendance Events is not a production house. It is a practice — the same word we use for every other vertical, because the same rigour applies. We do not take on volume. We take on occasions that warrant the level of care we intend to give them.
            </p>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: '0 0 56px', maxWidth: '54ch' }}>
              Weddings, anniversaries, birthdays, theme fairs, corporate galas, and special occasions — each category treated as its own discipline, each occasion led by a partner whose name is on the document.
            </p>
            {PILLARS.map(p => (
              <div key={p.roman} style={{ display: 'grid', gridTemplateColumns: '72px 1fr', gap: '28px', padding: '32px 0', borderTop: '1px solid var(--hairline-strong)', alignItems: 'start', transition: 'padding-left 240ms var(--ease-out-cinema)' }}
                className="ev-pillar-row"
              >
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '40px', lineHeight: 1, color: 'var(--brass-400)', letterSpacing: '0.04em' }}>{p.roman}</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-100)', marginBottom: '12px' }}>{p.label}</div>
                  <p style={{ fontFamily: 'var(--font-sans)', color: 'var(--silk-300)', fontSize: '14px', lineHeight: 1.7, margin: 0, maxWidth: '52ch' }}>{p.body}</p>
                </div>
              </div>
            ))}
            <div style={{ height: '1px', background: 'var(--hairline-strong)' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
