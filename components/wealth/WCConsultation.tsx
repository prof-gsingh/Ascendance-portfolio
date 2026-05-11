'use client';
import { useRef, useEffect, useState } from 'react';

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

export function WCConsultation() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', principal: '', stage: '', horizon: '', notes: '' });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));
  const r0 = useReveal(); const r1 = useReveal(); const r2 = useReveal(120);
  const refNum = useRef(Math.floor(100000 + Math.random() * 900000));

  if (submitted) {
    return (
      <section style={{ padding: 'clamp(96px, 12vw, 160px) clamp(32px, 6vw, 96px)', background: 'var(--obsidian-900)' }} id="wc-consultation">
        <div style={{ maxWidth: '1440px', margin: '0 auto', textAlign: 'center', padding: '64px 0' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ width: '28px', height: '1px', background: 'var(--brass-500)', display: 'inline-block' }}/>Consultation · By Invitation
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: '24px 0 0' }}>
            Received.<br/><em style={{ fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300 }}>A partner will write.</em>
          </h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: '32px auto 0', maxWidth: '48ch' }}>
            Your request has been logged with the clinic. The partner-in-charge for your stage will respond within three business days, on letterhead, by email.
          </p>
          <div style={{ marginTop: '48px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>
              REF · WC-{refNum.current} · {new Date().toISOString().slice(0, 10)}
            </span>
          </div>
          <div style={{ marginTop: '32px' }}>
            <button onClick={() => setSubmitted(false)} style={{
              fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase',
              background: 'transparent', border: 'none', padding: '4px 0', borderBottom: '1px solid var(--hairline-brass)',
              color: 'var(--silk-400)', cursor: 'pointer',
            }}>Begin a new consultation</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section style={{ padding: 'clamp(96px, 12vw, 160px) clamp(32px, 6vw, 96px)', background: 'var(--obsidian-900)' }} id="wc-consultation">
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <div ref={r0} className="io-reveal" style={{ marginBottom: '72px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brass-400)' }}>§ 06 · Private Consultation</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '96px', alignItems: 'start' }}>
          <div ref={r1} className="io-reveal">
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ width: '28px', height: '1px', background: 'var(--brass-500)', display: 'inline-block' }}/>Consultation · By Invitation
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: '24px 0 0' }}>
              Request a<br/>Private<br/><em style={{ fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300 }}>Consultation.</em>
            </h2>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: '36px 0 0', maxWidth: '48ch' }}>
              The clinic does not accept walk-ins. Each request is read by a partner. We will respond to qualifying briefs within three business days, on letterhead.
            </p>
            <div style={{ marginTop: '56px', padding: '24px 0', borderTop: '1px solid var(--hairline)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                <div>
                  <div style={{ color: 'var(--silk-500)', marginBottom: '8px' }}>Direct line</div>
                  <div style={{ color: 'var(--silk-200)', letterSpacing: '0.12em' }}>+91 11 4040 0000</div>
                </div>
                <div>
                  <div style={{ color: 'var(--silk-500)', marginBottom: '8px' }}>By post</div>
                  <div style={{ color: 'var(--silk-200)', letterSpacing: '0.06em', textTransform: 'none', fontFamily: 'var(--font-sans)', fontSize: '13px' }}>The Clinic, ASCENDANCE House, New Delhi</div>
                </div>
              </div>
            </div>
          </div>

          <div ref={r2} className="io-reveal">
            <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '32px' }}>
                <div>
                  <label className="wc-label">Name</label>
                  <input className="wc-input" required value={form.name} onChange={set('name')} placeholder="Full name"/>
                </div>
                <div>
                  <label className="wc-label">Email</label>
                  <input className="wc-input" type="email" required value={form.email} onChange={set('email')} placeholder="business@office.in"/>
                </div>
              </div>
              <div style={{ marginBottom: '32px' }}>
                <label className="wc-label">Principal Type</label>
                <select className="wc-select" value={form.principal} onChange={set('principal')}>
                  <option value="">Select…</option>
                  <option>HNW Individual</option>
                  <option>Family Principal</option>
                  <option>Business Owner · Pre-liquidity</option>
                  <option>Business Owner · Post-liquidity</option>
                  <option>Family Office</option>
                  <option>Institution</option>
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '32px' }}>
                <div>
                  <label className="wc-label">Stage of Wealth</label>
                  <select className="wc-select" value={form.stage} onChange={set('stage')}>
                    <option value="">Select…</option>
                    <option>Building</option>
                    <option>Consolidation</option>
                    <option>Preservation</option>
                    <option>Transfer</option>
                    <option>Diversion</option>
                    <option>Multiple</option>
                  </select>
                </div>
                <div>
                  <label className="wc-label">Engagement Horizon</label>
                  <select className="wc-select" value={form.horizon} onChange={set('horizon')}>
                    <option value="">Select…</option>
                    <option>3–5 years</option>
                    <option>5–10 years</option>
                    <option>10+ years</option>
                    <option>Multi-generational</option>
                  </select>
                </div>
              </div>
              <div style={{ marginBottom: '40px' }}>
                <label className="wc-label">Brief Note</label>
                <textarea className="wc-input wc-textarea" rows={4} value={form.notes} onChange={set('notes')}
                  placeholder="In two or three sentences, the matter at hand."
                  style={{ resize: 'vertical' }}/>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '18px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>Held in confidence · Read by Counsel</span>
                <button type="submit" style={{
                  fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase',
                  borderRadius: '2px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '12px',
                  padding: '16px 28px', border: 'none', background: 'var(--brass-500)', color: 'var(--obsidian-1000)',
                  transition: 'background 220ms var(--ease-out-cinema)',
                }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'var(--brass-400)')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'var(--brass-500)')}
                >
                  Request Consultation →
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
