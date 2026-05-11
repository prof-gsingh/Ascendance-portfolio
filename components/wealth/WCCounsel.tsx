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

const COUNSEL = [
  { roman: 'I',   title: 'Partner · Insurance & Estate',   img: '/images/wc-method-diagnosis.jpg', cred: 'Twenty-two years across life, indemnity, and trust architecture. Names disclosed at engagement.' },
  { roman: 'II',  title: 'Partner · Investments',         img: '/images/wc-counsel-2.jpg', cred: 'Former head of allocations at a Tier-1 family office. CFA. Discretion held above bio.' },
  { roman: 'III', title: 'Partner · Legal & Diligence',   img: '/images/wc-counsel-3.jpg', cred: 'Bar-admitted in three jurisdictions; ex-counsel to two listed boards. Identified to engaged principals only.' },
  { roman: 'IV',  title: 'Partner · Portfolio Management', img: '/images/wc-counsel-4.jpg', cred: 'Discretionary mandates north of nine figures since MMXIV. Named after the brief is signed.' },
];

export function WCCounsel() {
  const r0 = useReveal(); const r1 = useReveal(); const r2 = useReveal(120);
  return (
    <section style={{ padding: 'clamp(96px, 12vw, 160px) clamp(32px, 6vw, 96px)', background: 'var(--obsidian-1000)' }} id="counsel">
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div ref={r0} className="io-reveal" style={{ marginBottom: '72px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brass-400)' }}>§ 05 · The Counsel</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '96px', alignItems: 'start', marginBottom: '72px' }}>
          <div ref={r1} className="io-reveal">
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-400)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ width: '28px', height: '1px', background: 'var(--silk-500)', display: 'inline-block' }}/>The Counsel
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: '24px 0 0' }}>
              Who signs<br/>your <em style={{ fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300 }}>prescription.</em>
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: '36px 0 0', maxWidth: '48ch' }}>
              Every Ascendance Wealth Clinic engagement is led by a partner whose signature is on the document. No anonymous teams. No shifting account managers. The signature is the accountability.
            </p>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: '18px 0 0', maxWidth: '48ch' }}>
              Counsel are identified to engaged principals only. Until then, each is held under the discipline they sign for - and the Roman numeral that orders them.
            </p>
            <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <svg width="48" height="48" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="0.75" style={{ color: 'var(--brass-400)', opacity: 0.6 }}>
                <circle cx="32" cy="32" r="28"/><circle cx="32" cy="32" r="20"/>
                <line x1="32" y1="4" x2="32" y2="60"/><line x1="4" y1="32" x2="60" y2="32"/>
                <polygon points="32,10 36,32 32,30 28,32" fill="currentColor" opacity="0.6"/>
              </svg>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase', lineHeight: 1.7 }}>
                Counsel of IV<br/>One Signature · One Brief
              </div>
            </div>
          </div>
          <div ref={r2} className="io-reveal">
            <div className="wc-counsel-grid">
              {COUNSEL.map((c, i) => (
                <div className="wc-counsel-card" key={i}>
                  <div className="wc-portrait-frame">
                    <img src={c.img} alt="" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'grayscale(0.6) contrast(1.05) brightness(0.85)' }}/>
                    <div className="wc-portrait-overlay"/>
                    <div style={{ position: 'absolute', top: '20px', left: '24px', right: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', color: 'var(--brass-400)', textTransform: 'uppercase' }}>· {c.roman} ·</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.22em', color: 'var(--silk-300)', textTransform: 'uppercase' }}>Counsel</span>
                    </div>
                  </div>
                  <div style={{ padding: '24px 28px 0' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '24px', color: 'var(--silk-100)', letterSpacing: '-0.01em', lineHeight: 1.1 }}>Counsel {c.roman}</div>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)', marginTop: '8px' }}>{c.title}</div>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: 1.65, color: 'var(--silk-300)', marginTop: '14px', marginBottom: 0 }}>{c.cred}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
