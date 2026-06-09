'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Reveal } from '../primitives/Reveal';
import { SectionMarker } from '../primitives/SectionMarker';

const DIVISIONS = [
  {
    id: 'real-estate', href: '/real-estate', badge: 'Division I · MMXIX', title: 'Real Estate.',
    tagline: 'Land, residentials, institutional, commercial. From acquisition to clearance.',
    body: 'Eight practices across five jurisdictions - land assemblies, residentials, institutional builds, commercial, rentals, luxury apartments, farmhouses, and office complexes. Twelve cities. One accountable counsel line.',
    cta: 'Enter Real Estate',
    img: '/images/home-division-re.jpg',
  },
  {
    id: 'wealth', href: '/wealth', badge: 'Division II · MMXXII', title: 'Wealth Clinic.',
    tagline: 'Diagnose. Prescribe. Steward.',
    body: 'Nine disciplines - insurance architecture, financial planning, wealth creation, investments, forecasting, portfolio management, debt and equity advisory, legal and due diligence. Every prescription is signed.',
    cta: 'Enter Wealth Clinic',
    img: '/images/home-division-wealth.jpg',
  },
  {
    id: 'education', href: '/education', badge: 'Division III · MMXX', title: 'Education.',
    tagline: 'Borderless education. Curated pathways.',
    body: 'A global education practice - five hundred university partners across eight countries, four specialised programmes, and a foundation pathway that lets a student begin in India and finish anywhere. One million counselling hours and counting.',
    cta: 'Enter Education',
    img: '/images/home-division-edu.jpg',
  },
  {
    id: 'events', href: '/events', badge: 'Division IV · MMXXVI', title: 'Events.',
    tagline: 'Conceived. Designed. Produced. Remembered.',
    body: 'An event management practice for occasions that warrant the weight of care — weddings, anniversaries, birthdays, theme fairs, corporate galas, and special occasions. Six categories. One accountable coordinator. Three hundred and forty occasions composed.',
    cta: 'Enter Events',
    img: '/images/home-division-events.jpg',
  },
];

function DivisionCard({ d }: { d: typeof DIVISIONS[0] }) {
  const [hover, setHover] = useState(false);
  return (
    <Link href={d.href}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        background: 'var(--obsidian-700)', border: `1px solid ${hover ? 'var(--brass-400)' : 'rgba(212,185,126,0.22)'}`,
        borderRadius: '2px', display: 'flex', flexDirection: 'column', textDecoration: 'none',
        overflow: 'hidden', boxShadow: 'var(--shadow-inset-hairline), var(--shadow-2)',
        transition: 'all 320ms var(--ease-out-cinema)',
        transform: hover ? 'translateY(-6px)' : 'translateY(0)',
      }}>
      <div style={{
        position: 'relative', width: '100%', aspectRatio: '2 / 1',
        backgroundImage: `url(${d.img})`, backgroundSize: 'cover', backgroundPosition: 'center',
        filter: hover ? 'grayscale(0%) brightness(0.85)' : 'grayscale(40%) brightness(0.7)',
        transition: 'filter 320ms var(--ease-out-cinema)',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,11,13,0.2) 0%, rgba(10,11,13,0.6) 100%)' }} />
        <div style={{
          position: 'absolute', top: 20, left: 20,
          fontFamily: 'var(--font-sans)', fontSize: '9.5px', fontWeight: 500,
          letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-300)',
          padding: '6px 10px', border: '1px solid var(--hairline-brass)',
          background: 'rgba(10,11,13,0.5)', backdropFilter: 'blur(8px)',
        }}>{d.badge}</div>
      </div>
      <div style={{ padding: '40px 36px 36px', display: 'flex', flexDirection: 'column', gap: '18px', flex: 1 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '52px', lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)', margin: 0 }}>{d.title}</h3>
        <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400, fontSize: '18px', lineHeight: 1.4, color: 'var(--brass-300)', margin: 0, letterSpacing: '-0.005em' }}>{d.tagline}</p>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13.5px', lineHeight: 1.7, color: 'var(--silk-300)', margin: 0 }}>{d.body}</p>
        <div style={{ flex: 1 }} />
        <div style={{ marginTop: '8px', paddingTop: '24px', borderTop: '1px solid var(--hairline)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{
            fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase',
            color: hover ? 'var(--brass-400)' : 'var(--silk-100)', transition: 'color 220ms var(--ease-out-cinema)',
            display: 'inline-flex', alignItems: 'center', gap: '12px',
          }}>
            {d.cta}
            <span style={{ fontSize: 14, transform: hover ? 'translateX(4px)' : 'translateX(0)', transition: 'transform 220ms var(--ease-out-cinema)' }}>→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export function HomeDivisions() {
  return (
    <section id="divisions" style={{ background: 'var(--obsidian-900)', padding: '160px 48px', borderTop: '1px solid var(--hairline)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <Reveal><SectionMarker>§ 02 · The Divisions</SectionMarker></Reveal>
        <Reveal delay={120}>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(56px, 7vw, 88px)',
            lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)', margin: '88px 0 80px', maxWidth: '14ch',
          }}>Four operating arms.<br /><span style={{ color: 'var(--silk-300)' }}>One signature.</span></h2>
        </Reveal>
        <div className="asc-divisions-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '32px' }}>
          {DIVISIONS.map((d, i) => (
            <Reveal key={d.id} delay={i * 120}><DivisionCard d={d} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
