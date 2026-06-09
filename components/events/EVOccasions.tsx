'use client';
import { useRef, useEffect } from 'react';

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { setTimeout(() => el.classList.add('in'), delay); obs.disconnect(); } });
    }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const OCCASIONS = [
  {
    roman: 'I', label: 'Weddings',
    img: '/images/ev-wedding.jpg',
    body: 'From the rehearsal dinner to the final farewell. Conceived with the couple, executed with a team of specialists, and documented as a permanent record. No template. No shortcuts.',
    note: 'Venues · Florals · Catering · Choreography · Photography',
  },
  {
    roman: 'II', label: 'Anniversaries',
    img: '/images/ev-anniversary.jpg',
    body: 'A milestone occasion demands the weight of its meaning. We design intimate dinners, private celebrations, and milestone evenings that honour the occasion rather than perform it.',
    note: 'Intimate · Private · Milestone-calibrated',
  },
  {
    roman: 'III', label: 'Birthdays',
    img: '/images/ev-birthday.jpg',
    body: 'Milestone birthdays — from the significant 30 to the rare 80 — treated with the gravity and joy they carry. From curated private dinners to full venue productions.',
    note: 'Private Dinners · Venue Productions · Curated Gifting',
  },
  {
    roman: 'IV', label: 'Theme Fairs & Exhibitions',
    img: '/images/ev-fair.jpg',
    body: 'Curated cultural and commercial fairs — art, craft, food, and concept. Full spatial design, vendor curation, visitor flow, and brand execution from open to close.',
    note: 'Spatial Design · Vendor Curation · Brand Execution',
  },
  {
    roman: 'V', label: 'Corporate & Galas',
    img: '/images/ev-corporate.jpg',
    body: 'Black-tie galas, annual awards evenings, product launches, and institutional celebrations. Protocol-aware, brand-consistent, and executed with the formality the occasion demands.',
    note: 'Awards Evenings · Product Launches · Institutional Dinners',
  },
  {
    roman: 'VI', label: 'Special Occasions',
    img: '/images/ev-special.jpg',
    body: 'Engagements, home-comings, reunions, and occasions with no standard category. The brief is written from scratch. The occasion determines the method, not the other way round.',
    note: 'Engagements · Homecomings · Bespoke Occasions',
  },
];

export function EVOccasions() {
  const r0 = useReveal(); const r1 = useReveal(80); const r2 = useReveal(160);
  return (
    <section className="wc-ink-section" id="occasions" style={{ padding: 'clamp(96px, 12vw, 160px) clamp(32px, 6vw, 96px)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div ref={r0} className="io-reveal" style={{ marginBottom: '72px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brass-400)' }}>§ 02 · The Occasions</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '96px', alignItems: 'start', marginBottom: '80px' }}>
          <div ref={r1} className="io-reveal">
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-400)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ width: '28px', height: '1px', background: 'var(--silk-500)', display: 'inline-block' }} />Six Categories
            </span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: '24px 0 0' }}>
              Six occasions.<br /><em style={{ fontStyle: 'italic', color: 'var(--brass-400)', fontWeight: 300 }}>One practice.</em>
            </h2>
          </div>
          <div ref={r2} className="io-reveal" style={{ alignSelf: 'end' }}>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.7, color: 'var(--silk-300)', margin: 0, maxWidth: '52ch' }}>
              Each occasion category is treated as its own discipline. We do not apply a generic event template — we hold the brief until we understand what the occasion needs to be, then we design toward that.
            </p>
          </div>
        </div>

        {/* 3x2 image grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2px', background: 'var(--hairline-strong)' }}>
          {OCCASIONS.map((occ, i) => (
            <OccasionCard key={occ.roman} occ={occ} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function OccasionCard({ occ, delay }: { occ: typeof OCCASIONS[0]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { setTimeout(() => el.classList.add('in'), delay); obs.disconnect(); } });
    }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return (
    <div ref={ref} className="io-reveal ev-occasion-card">
      <img src={occ.img} alt="" loading="lazy" />
      <div className="ev-occasion-reveal">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '12px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', color: 'var(--brass-400)', textTransform: 'uppercase' }}>· {occ.roman} ·</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.22em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>Occasion</span>
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '28px', color: 'var(--silk-100)', letterSpacing: '-0.01em', lineHeight: 1.1, marginBottom: '4px' }}>{occ.label}</div>
        <div className="ev-occasion-body">
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: 1.65, color: 'var(--silk-300)', margin: '14px 0 12px' }}>{occ.body}</p>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.22em', color: 'var(--brass-500)', textTransform: 'uppercase' }}>{occ.note}</div>
        </div>
      </div>
    </div>
  );
}
