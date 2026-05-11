'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Icon } from './ui/Icon';
import { scrambleIn } from '@/lib/scramble';
import { CITIES } from '@/lib/re-data';

gsap.registerPlugin(ScrollTrigger);

const CARD_WIDTHS = [
  'clamp(360px,30vw,440px)',
  'clamp(420px,35vw,520px)',
  'clamp(380px,32vw,460px)',
  'clamp(440px,36vw,540px)',
  'clamp(360px,30vw,420px)',
  'clamp(400px,33vw,480px)',
  'clamp(440px,36vw,520px)',
  'clamp(380px,31vw,440px)',
  'clamp(420px,35vw,500px)',
  'clamp(360px,30vw,440px)',
  'clamp(400px,33vw,480px)',
  'clamp(380px,31vw,440px)',
];

function CityCard({ city, width, index }: { city: typeof CITIES[0]; width: string; index: number }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        containerAnimation: (window as any).__portfolioScrollTween,
        start: 'left right',
        end: 'right left',
        scrub: 0.5,
        onUpdate: (self) => {
          if (imgRef.current) gsap.set(imgRef.current, { x: (self.progress - 0.5) * -55 });
        },
      });
    });
    return () => ctx.revert();
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r || !cardRef.current) return;
    const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2);
    const dy = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
    gsap.to(cardRef.current, {
      rotateY: dx * 5, rotateX: -dy * 3,
      duration: 0.45, ease: 'power2.out', transformPerspective: 1000,
    });
  };

  const onLeave = () => {
    setHovered(false);
    if (cardRef.current) gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, duration: 0.65, ease: 'power2.out' });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
      style={{
        flexShrink: 0, width,
        height: 'calc(100vh - 180px)', maxHeight: '700px', minHeight: '480px',
        background: 'var(--obsidian-700)', borderRadius: '2px', overflow: 'hidden',
        position: 'relative', boxShadow: 'var(--shadow-inset-hairline), var(--shadow-3)',
        willChange: 'transform', cursor: 'default',
        display: 'flex', flexDirection: 'column',
      }}
    >
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px', zIndex: 4,
        background: 'linear-gradient(90deg, transparent, var(--brass-400) 30%, var(--brass-400) 70%, transparent)',
        opacity: hovered ? 1 : 0, transition: 'opacity 280ms var(--ease-out-cinema)',
      }} />

      <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
        <div ref={imgRef} style={{ position: 'absolute', inset: '-8% -5%', willChange: 'transform' }}>
          <Image
            src={city.img} alt={city.city} fill
            sizes="(max-width:768px) 100vw, 40vw"
            style={{
              objectFit: 'cover',
              filter: hovered
                ? 'saturate(0.4) contrast(1.1) brightness(0.3)'
                : 'saturate(0.55) contrast(1.08) brightness(0.78)',
              transition: 'filter 380ms var(--ease-out-cinema)',
            }}
          />
        </div>

        <div style={{
          position: 'absolute', top: '16px', right: '16px', zIndex: 2,
          fontFamily: 'var(--font-mono)', fontSize: '8px',
          letterSpacing: '0.16em', textTransform: 'uppercase',
          padding: '5px 10px', borderRadius: '999px',
          border: '1px solid var(--hairline-strong)',
          background: 'rgba(22,25,31,0.78)', backdropFilter: 'blur(8px)',
          color: 'var(--brass-400)',
          opacity: hovered ? 0 : 1, transition: 'opacity 220ms',
        }}>{city.badge}</div>

        <div style={{
          position: 'absolute', inset: 0, zIndex: 3,
          opacity: hovered ? 1 : 0, transition: 'opacity 320ms var(--ease-out-cinema)',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          padding: '36px 32px',
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: '9px',
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--brass-400)', marginBottom: '20px',
          }}>
            {city.partner} · {city.serviceDesk}
          </div>

          <div style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'var(--silk-300)', lineHeight: 1.65, marginBottom: '8px' }}>
            {city.regulatory}
          </div>

          <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {city.activeVolumes.map(v => (
              <span key={v} style={{
                fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.12em',
                padding: '4px 9px', border: '1px solid var(--hairline-brass)',
                color: 'var(--brass-400)', borderRadius: '2px',
              }}>Vol. {v}</span>
            ))}
          </div>

          <div style={{
            marginTop: '28px', display: 'flex', alignItems: 'center', gap: '8px',
            fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
          }}>
            Brief on this market <Icon name="arrow" size={12} color="var(--brass-400)" />
          </div>
        </div>
      </div>

      <div style={{ padding: '22px 26px', background: 'var(--obsidian-700)', flexShrink: 0 }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '9px',
          letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brass-400)',
          marginBottom: '6px',
        }}>{String(index + 1).padStart(2, '0')} · {city.jurisdiction}</div>

        <div style={{
          fontFamily: 'var(--font-display)', fontWeight: 300,
          fontSize: 'clamp(20px, 1.8vw, 28px)',
          lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--silk-100)',
          marginBottom: '6px',
        }}>{city.city}.</div>

        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', lineHeight: 1.55, color: 'var(--silk-500)', margin: '0 0 14px' }}>{city.areas}</p>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          paddingTop: '14px', borderTop: '1px solid var(--hairline)', gap: '8px',
        }}>
          {[
            ['Jurisdiction', city.jurisdiction],
            ['Active Vols.', city.activeVolumes.map(v => `${v}`).join(' · ')],
            ['From', city.engagementFrom],
          ].map(([l, v]) => (
            <div key={l}>
              <div style={{ fontSize: '8px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--silk-600)', fontFamily: 'var(--font-sans)' }}>{l}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--platinum-300)', marginTop: '3px' }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function REPortfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);
  const headerRef  = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const h2Ref      = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track   = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: headerRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          if (eyebrowRef.current) scrambleIn(eyebrowRef.current, 'The Portfolio', 700);
          if (h2Ref.current) {
            gsap.fromTo(h2Ref.current,
              { clipPath: 'inset(0 0 100% 0)', y: '32px' },
              { clipPath: 'inset(0 0 0% 0)', y: '0px', duration: 1.0, ease: 'power3.out', delay: 0.22 });
          }
        },
      });

      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.5,
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
        },
      });

      (window as any).__portfolioScrollTween = tween;
    }, sectionRef);

    return () => {
      ctx.revert();
      delete (window as any).__portfolioScrollTween;
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      style={{
        height: '100vh', overflow: 'hidden',
        background: 'var(--obsidian-900)',
        borderTop: '1px solid var(--hairline)', position: 'relative',
      }}
    >
      <div
        ref={trackRef}
        style={{
          display: 'flex', height: '100%', alignItems: 'center',
          gap: '20px', padding: '0 clamp(20px, 3vw, 32px)',
          width: 'max-content', willChange: 'transform',
        }}
      >
        <div
          ref={headerRef}
          style={{ flexShrink: 0, width: 'clamp(280px, 26vw, 380px)', paddingRight: '40px' }}
        >
          <div style={{
            fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--brass-400)',
            display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '24px',
          }}>
            <span style={{ width: '24px', height: '1px', background: 'var(--brass-400)' }} />
            <span ref={eyebrowRef}>The Portfolio</span>
          </div>

          <div className="re-line-clip">
            <h2
              ref={h2Ref}
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 300,
                fontSize: 'clamp(28px, 3vw, 46px)',
                lineHeight: 1.05, letterSpacing: '-0.025em', color: 'var(--silk-100)',
                margin: '0 0 24px',
              }}
            >
              XII cities.<br />Five jurisdictions.
            </h2>
          </div>

          <p style={{
            fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: 1.7,
            color: 'var(--silk-400)', margin: '0 0 28px',
          }}>
            Scroll to walk the markets we operate in.
            Hover any city for the local desk, regulatory frame, and active service volumes.
          </p>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--silk-500)',
          }}>
            <span style={{ width: '32px', height: '1px', background: 'var(--hairline-brass)' }} />
            Scroll to explore
            <Icon name="arrow" size={12} color="var(--silk-500)" />
          </div>

          <div style={{
            marginTop: '32px', fontFamily: 'var(--font-mono)', fontSize: '10px',
            color: 'var(--silk-500)', letterSpacing: '0.08em',
          }}>
            MMXXVI · IND · ARE · GBR · SGP · USA
          </div>
        </div>

        {CITIES.map((city, i) => (
          <CityCard key={city.city} city={city} width={CARD_WIDTHS[i]} index={i} />
        ))}

        <div style={{
          flexShrink: 0, width: 'clamp(240px, 22vw, 320px)', paddingLeft: '28px',
          display: 'flex', flexDirection: 'column', gap: '18px',
        }}>
          <div style={{
            fontFamily: 'var(--font-display)', fontWeight: 300,
            fontSize: 'clamp(22px, 2.2vw, 32px)',
            lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--silk-200)',
          }}>
            Begin the<br />briefing.
          </div>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: 1.65, color: 'var(--silk-400)', margin: 0 }}>
            A senior partner will reach out within 48 hours with the
            full engagement framework for your target market.
          </p>
          <a href="#re-briefing" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase',
            background: 'var(--brass-500)', color: 'var(--obsidian-1000)',
            padding: '16px 24px', borderRadius: '2px', border: 'none',
            textDecoration: 'none', width: 'fit-content',
            transition: 'background 180ms var(--ease-out-cinema)',
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--brass-400)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--brass-500)'; }}
          >
            Private Briefing <Icon name="arrow" size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
