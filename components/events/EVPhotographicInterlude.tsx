'use client';
import { useRef, useEffect } from 'react';

function useReveal(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { setTimeout(() => el.classList.add('in'), delay); obs.disconnect(); } });
    }, { threshold: 0.06 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

export function EVPhotographicInterlude() {
  const ref = useReveal();
  return (
    <section style={{ position: 'relative', height: 'clamp(400px, 55vw, 720px)', overflow: 'hidden', background: 'var(--obsidian-1000)' }}>
      <div ref={ref} className="io-reveal" style={{ height: '100%' }}>
        <img
          src="/images/home-division-events.jpg"
          alt=""
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.35) brightness(0.6) contrast(1.1)', transform: 'scale(1.04)' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,11,13,0.5) 0%, transparent 30%, transparent 60%, rgba(10,11,13,0.75) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(32px, 5vw, 72px)', color: 'var(--silk-100)', letterSpacing: '-0.025em', fontStyle: 'italic', lineHeight: 1.1 }}>
              "The occasion is the client.<br />We hold it accordingly."
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.32em', color: 'var(--brass-400)', textTransform: 'uppercase', marginTop: '28px' }}>Ascendance Events · MMXXVI</div>
          </div>
        </div>
      </div>
    </section>
  );
}
