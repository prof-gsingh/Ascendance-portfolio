'use client';
import { useEffect, useRef, useState } from 'react';

export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [out, setOut] = useState(value);

  useEffect(() => {
    if (!ref.current) return;
    const m = String(value).match(/^(\d+)(.*)$/);
    if (!m) { setOut(value); return; }
    const target = parseInt(m[1], 10);
    const suffix = m[2];
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setOut(Math.round(target * eased) + suffix);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value, duration]);

  return <span ref={ref}>{out}</span>;
}
