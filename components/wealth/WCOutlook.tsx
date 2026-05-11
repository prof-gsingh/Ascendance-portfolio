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

export function WCOutlook() {
  const r0 = useReveal(); const r1 = useReveal(); const r2 = useReveal(140);
  return (
    <section style={{
      background: 'linear-gradient(180deg, var(--obsidian-900) 0%, var(--obsidian-1000) 100%)',
      position: 'relative', overflow: 'hidden',
      padding: 'clamp(96px, 12vw, 160px) clamp(32px, 6vw, 96px)',
    }} id="outlook">
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div ref={r0} className="io-reveal" style={{ marginBottom: '72px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brass-400)' }}>§ 04 · The Outlook</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '96px', alignItems: 'center' }}>
          <div ref={r1} className="io-reveal">
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-400)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ width: '28px', height: '1px', background: 'var(--silk-500)', display: 'inline-block' }}/>An Annual Document
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: '24px 0 0' }}>
              The 2026<br/>Capital <em style={{ fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300 }}>Outlook.</em>
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: '36px 0 0', maxWidth: '48ch' }}>
              Each year the clinic publishes a single hardcover document, sent to engaged principals and held under embargo until release. It frames the macro view we are working from, the prescriptions currently held across our books, and the recalibrations expected in the coming cycle.
            </p>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: '18px 0 0', maxWidth: '48ch' }}>
              Vol. III is bound this March. Two hundred and forty pages. One signature. Plain English.
            </p>
            <div style={{ marginTop: '40px', display: 'flex', gap: '18px', flexWrap: 'wrap', alignItems: 'center' }}>
              <button style={{
                fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase',
                borderRadius: '2px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '12px',
                padding: '16px 28px', border: 'none', background: 'var(--brass-500)', color: 'var(--obsidian-1000)',
                transition: 'background 220ms var(--ease-out-cinema)',
              }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'var(--brass-400)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--brass-500)')}
              >
                Request a Copy →
              </button>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>By invitation · 1,200 copies</span>
            </div>
          </div>

          <div ref={r2} className="io-reveal">
            {/* 3D Book */}
            <div style={{ position: 'relative', perspective: '2000px', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '560px' }}>
              <img
                src="/images/wc-outlook-library.jpg"
                alt=""
                loading="lazy"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.35) contrast(1.1) saturate(0.7)', opacity: 0.5 }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 30%, var(--obsidian-1000) 75%)' }}/>
              <div style={{ position: 'absolute', bottom: '12%', left: '50%', transform: 'translateX(-50%)', width: '480px', height: '60px', background: 'radial-gradient(ellipse, rgba(212,185,126,0.18), transparent 70%)', filter: 'blur(20px)' }}/>
              <div className="wc-book">
                {/* Pages */}
                <div style={{ position: 'absolute', right: '-2px', top: '4px', bottom: '4px', width: '6px', background: 'repeating-linear-gradient(90deg, #d8d2c5 0 1px, #c2bda8 1px 2px)', transform: 'rotateY(8deg)', transformOrigin: 'left', borderRadius: '0 1px 1px 0' }}/>
                {/* Spine */}
                <div style={{ position: 'absolute', left: '-14px', top: 0, bottom: 0, width: '14px', background: 'linear-gradient(90deg, #050505, #1a1a1a)', transform: 'rotateY(90deg)', transformOrigin: 'right' }}/>
                {/* Cover */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(135deg, #1a1a1a 0%, #0c0c0c 60%, #1f1f1f 100%)',
                  borderLeft: '6px solid #060606',
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  padding: '40px 32px',
                }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.014) 0 1px, transparent 1px 3px), radial-gradient(ellipse at 30% 30%, rgba(245,243,238,0.06), transparent 60%)', pointerEvents: 'none' }}/>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.32em', color: '#d4b97e', textTransform: 'uppercase', opacity: 0.85 }}>VOL · III</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.32em', color: '#d4b97e', textTransform: 'uppercase', opacity: 0.85 }}>MMXXVI</span>
                  </div>
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.32em', color: '#d4b97e', textTransform: 'uppercase', marginBottom: '18px', opacity: 0.6 }}>Ascendance · Wealth Clinic</div>
                    <div style={{
                      fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '22px', letterSpacing: '0.02em', lineHeight: 1.15,
                      background: 'linear-gradient(180deg, #e8d7a6, #b8945e 60%, #8c7340)',
                      WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    }}>
                      The 2026<br/>Capital<br/>Outlook
                    </div>
                    <div style={{ height: '1px', background: 'linear-gradient(to right, #b8945e, transparent)', marginTop: '22px', marginBottom: '14px' }}/>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.32em', color: '#d4b97e', textTransform: 'uppercase', opacity: 0.7 }}>An Annual Written View</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
                    <div style={{ width: '32px', height: '32px', border: '0.75px solid #6a5530', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '18px', color: '#d4b97e', fontWeight: 300 }}>A</span>
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.32em', color: '#d4b97e', textTransform: 'uppercase', opacity: 0.55 }}>By Invitation</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
