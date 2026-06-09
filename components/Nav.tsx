'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AMark } from './primitives/AMark';
import { Button } from './primitives/Button';

const NAV_LINKS_HOME = [
  { id: 'mandate',     label: 'The Mandate' },
  { id: 'divisions',   label: 'The Divisions' },
  { id: 'practice',    label: 'The Practice' },
  { id: 'jurisdictions', label: 'Jurisdictions' },
  { id: 'briefing',    label: 'Briefing' },
];
const NAV_LINKS_REAL_ESTATE = [
  { id: 'portfolio', label: 'The Portfolio' },
  { id: 'services',  label: 'The Practice' },
  { id: 'briefing',  label: 'Briefing' },
];
const NAV_LINKS_WEALTH = [
  { id: 'practice',        label: 'The Practice' },
  { id: 'method',          label: 'The Method' },
  { id: 'wc-consultation', label: 'Briefing' },
];
const NAV_LINKS_EDUCATION = [
  { id: 'practice',   label: 'The Practice' },
  { id: 'programmes', label: 'The Programmes' },
  { id: 'network',    label: 'The Network' },
  { id: 'briefing',   label: 'Briefing' },
];
const NAV_LINKS_EVENTS = [
  { id: 'occasions',     label: 'Occasions' },
  { id: 'method',        label: 'The Method' },
  { id: 'portfolio',     label: 'Portfolio' },
  { id: 'ev-commission', label: 'Commission' },
];

const ROUTE_META = {
  home: {
    wordmark: null,
    links: NAV_LINKS_HOME,
    cta: 'Private Briefing',
    other: [['/real-estate', 'Real Estate'], ['/wealth', 'Wealth Clinic'], ['/education', 'Education'], ['/events', 'Events']],
  },
  'real-estate': {
    wordmark: 'Real Estate',
    links: NAV_LINKS_REAL_ESTATE,
    cta: 'Private Briefing',
    other: [['/', 'Ascendance Group'], ['/wealth', 'Wealth Clinic'], ['/education', 'Education'], ['/events', 'Events']],
  },
  wealth: {
    wordmark: 'Wealth Clinic',
    links: NAV_LINKS_WEALTH,
    cta: 'Private Consultation',
    other: [['/', 'Ascendance Group'], ['/real-estate', 'Real Estate'], ['/education', 'Education'], ['/events', 'Events']],
  },
  education: {
    wordmark: 'Education',
    links: NAV_LINKS_EDUCATION,
    cta: 'Private Counselling',
    other: [['/', 'Ascendance Group'], ['/real-estate', 'Real Estate'], ['/wealth', 'Wealth Clinic'], ['/events', 'Events']],
  },
  events: {
    wordmark: 'Events',
    links: NAV_LINKS_EVENTS,
    cta: 'Commission an Event',
    other: [['/', 'Ascendance Group'], ['/real-estate', 'Real Estate'], ['/wealth', 'Wealth Clinic'], ['/education', 'Education']],
  },
} as const;

type Route = keyof typeof ROUTE_META;

const DIVISION_COLORS: Record<string, string> = {
  'real-estate': '#C4A96A',
  wealth: '#B8A458',
  education: '#C4A96A',
  events: '#D4B97E',
};

function CrossNav({ route }: { route: Route }) {
  if (route === 'home') return null;
  const others = ROUTE_META[route].other;
  const wordmark = ROUTE_META[route].wordmark;
  const accentColor = DIVISION_COLORS[route] || 'var(--brass-400)';

  return (
    <div className="asc-cross-nav" style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 99,
      display: 'flex', justifyContent: 'space-between', alignItems: 'stretch',
      background: 'var(--obsidian-1000)',
      borderBottom: '1px solid var(--hairline)',
      fontFamily: 'var(--font-sans)', fontSize: '9.5px', fontWeight: 500,
      letterSpacing: '0.18em', textTransform: 'uppercase',
    }}>
      {/* Left — current division badge */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0',
        borderRight: '1px solid var(--hairline)',
        flexShrink: 0,
      }}>
        <div style={{
          width: '3px', alignSelf: 'stretch',
          background: accentColor,
          flexShrink: 0,
        }} />
        <span style={{
          padding: '6px 18px 6px 14px',
          fontFamily: 'var(--font-sans)', fontSize: '9.5px', fontWeight: 600,
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: accentColor,
        }}>
          {wordmark}
        </span>
      </div>

      {/* Right — other divisions */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0',
        padding: '0 clamp(16px, 3vw, 32px)',
        flex: 1, justifyContent: 'flex-end',
      }}>
        {others.map(([href, label], i) => (
          <span key={href} style={{ display: 'inline-flex', alignItems: 'center', gap: '0' }}>
            {i > 0 && (
              <span style={{
                width: '1px', height: '12px', background: 'var(--hairline-strong)',
                display: 'inline-block', margin: '0 14px',
              }} />
            )}
            <Link href={href} style={{
              color: 'var(--silk-500)', textDecoration: 'none',
              display: 'inline-flex', alignItems: 'center', gap: '5px',
              padding: '6px 0',
              transition: 'color 180ms var(--ease-out-cinema)',
              position: 'relative',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--brass-300)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--silk-500)')}
            >
              <span>{label}</span>
              <span style={{ fontSize: '10px', opacity: 0.7 }}>→</span>
            </Link>
          </span>
        ))}
      </div>
    </div>
  );
}

function MobileMenu({
  open, onClose, links, other, cta, onBriefing,
}: {
  open: boolean;
  onClose: () => void;
  links: readonly { id: string; label: string }[];
  other: readonly (readonly [string, string])[];
  cta: string;
  onBriefing?: () => void;
}) {
  const scrollTo = (id: string) => {
    onClose();
    if (id === 'briefing' && onBriefing) { onBriefing(); return; }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 999,
      background: 'rgba(10,11,13,0.97)',
      backdropFilter: 'blur(40px)',
      WebkitBackdropFilter: 'blur(40px)',
      display: 'flex', flexDirection: 'column',
      justifyContent: 'center', alignItems: 'center',
      gap: 0,
      animation: 'wc-fade-in 240ms var(--ease-out-cinema) both',
    }}>
      <button onClick={onClose} style={{
        position: 'absolute', top: '24px', right: '24px',
        background: 'none', border: '1px solid var(--hairline)',
        color: 'var(--silk-400)', fontFamily: 'var(--font-mono)',
        fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase',
        padding: '8px 16px', cursor: 'pointer',
        transition: 'color 180ms var(--ease-out-cinema), border-color 180ms var(--ease-out-cinema)',
      }}
        onMouseEnter={e => { (e.currentTarget.style.color = 'var(--brass-400)'); (e.currentTarget.style.borderColor = 'var(--brass-400)'); }}
        onMouseLeave={e => { (e.currentTarget.style.color = 'var(--silk-400)'); (e.currentTarget.style.borderColor = 'var(--hairline)'); }}
      >Close</button>

      <div style={{ width: '100%', maxWidth: '480px', padding: '0 32px' }}>
        {links.map(item => (
          <button key={item.id} onClick={() => scrollTo(item.id)} style={{
            display: 'block', width: '100%', textAlign: 'left',
            background: 'none', border: 'none', borderBottom: '1px solid var(--hairline)',
            padding: '22px 0',
            fontFamily: 'var(--font-display)', fontWeight: 300,
            fontSize: 'clamp(24px, 6vw, 40px)', letterSpacing: '-0.02em',
            color: 'var(--silk-200)', cursor: 'pointer',
            transition: 'color 180ms var(--ease-out-cinema), padding-left 180ms var(--ease-out-cinema)',
          }}
            onMouseEnter={e => { (e.currentTarget.style.color = 'var(--brass-300)'); (e.currentTarget.style.paddingLeft = '12px'); }}
            onMouseLeave={e => { (e.currentTarget.style.color = 'var(--silk-200)'); (e.currentTarget.style.paddingLeft = '0'); }}
          >{item.label}</button>
        ))}

        <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {other.map(([href, label]) => (
            <Link key={href} href={href} onClick={onClose} style={{
              fontFamily: 'var(--font-sans)', fontSize: '10px', letterSpacing: '0.22em',
              textTransform: 'uppercase', color: 'var(--silk-500)', textDecoration: 'none',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              transition: 'color 180ms var(--ease-out-cinema)',
            }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--brass-400)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--silk-500)')}
            >
              <span style={{ color: 'var(--brass-400)' }}>→</span> {label}
            </Link>
          ))}
        </div>

        <div style={{ marginTop: '40px' }}>
          <button onClick={() => { onClose(); onBriefing?.(); }} style={{
            width: '100%', padding: '18px', border: '1px solid var(--brass-400)',
            background: 'transparent', color: 'var(--brass-300)',
            fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500,
            letterSpacing: '0.22em', textTransform: 'uppercase', cursor: 'pointer',
            transition: 'background 220ms var(--ease-out-cinema), color 220ms var(--ease-out-cinema)',
          }}
            onMouseEnter={e => { (e.currentTarget.style.background = 'var(--brass-400)'); (e.currentTarget.style.color = 'var(--obsidian-900)'); }}
            onMouseLeave={e => { (e.currentTarget.style.background = 'transparent'); (e.currentTarget.style.color = 'var(--brass-300)'); }}
          >{cta}</button>
        </div>
      </div>
    </div>
  );
}

export function Nav({ route = 'home', onBriefing }: { route?: Route; onBriefing?: () => void }) {
  const [scrolled, setScrolled]   = useState(false);
  const [active, setActive]       = useState('');
  const [menuOpen, setMenuOpen]   = useState(false);
  const meta    = ROUTE_META[route];
  const topOffset = route === 'home' ? 0 : 28;
  const links   = meta.links || [];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!links.length) return;
    const els = links.map(l => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [route]);

  const scrollTo = (id: string) => {
    if (id === 'briefing' && onBriefing) { onBriefing(); return; }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <CrossNav route={route} />
      <nav style={{
        position: 'fixed', top: topOffset, left: 0, right: 0, zIndex: 100, height: '72px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 clamp(20px, 4vw, 48px)', gap: '16px',
        background: scrolled ? 'rgba(10,11,13,0.88)' : 'rgba(10,11,13,0.0)',
        backdropFilter: scrolled ? 'blur(28px) saturate(1.2)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(28px) saturate(1.2)' : 'none',
        borderBottom: scrolled ? '1px solid var(--hairline)' : '1px solid transparent',
        transition: 'background 320ms var(--ease-out-cinema), border-color 320ms var(--ease-out-cinema)',
      }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '14px', textDecoration: 'none', border: 'none', flexShrink: 0 }}>
          <AMark size={28} />
          <span style={{
            fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 500,
            letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--silk-100)',
          }}>Ascendance</span>
          {meta.wordmark && (
            <span style={{
              fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 400,
              letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--silk-400)',
              borderLeft: '1px solid var(--silk-600)', paddingLeft: '14px', marginLeft: '4px',
            }}>{meta.wordmark}</span>
          )}
        </Link>

        {/* Desktop nav links */}
        {links.length > 0 && (
          <div className="asc-nav-links">
            {links.map(item => (
              <button key={item.id}
                onClick={() => scrollTo(item.id)}
                style={{
                  background: 'none', border: 'none', padding: '6px 0',
                  fontFamily: 'var(--font-sans)', fontSize: '10.5px', fontWeight: 500,
                  letterSpacing: '0.22em', textTransform: 'uppercase', cursor: 'pointer',
                  color: active === item.id ? 'var(--silk-100)' : 'var(--silk-300)',
                  borderBottom: active === item.id ? '1px solid var(--brass-400)' : '1px solid transparent',
                  whiteSpace: 'nowrap',
                  transition: 'color 180ms var(--ease-out-cinema), border-color 180ms var(--ease-out-cinema)',
                }}
              >{item.label}</button>
            ))}
          </div>
        )}

        {/* Desktop CTA */}
        <div className="asc-nav-cta">
          <Button variant="primary" size="sm" onClick={onBriefing}>
            {meta.cta || 'Private Briefing'}
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`asc-hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={links}
        other={meta.other as readonly (readonly [string, string])[]}
        cta={meta.cta}
        onBriefing={onBriefing}
      />
    </>
  );
}
