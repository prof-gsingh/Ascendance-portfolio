const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789·-·';

export function scrambleIn(
  el: HTMLElement,
  finalText: string,
  duration = 900,
  delay = 0,
): () => void {
  let raf: number;
  let startTime: number | null = null;
  let timer: ReturnType<typeof setTimeout>;

  const run = () => {
    const animate = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const resolved = Math.floor(progress * finalText.length);

      el.textContent = finalText
        .split('')
        .map((ch, i) => {
          if (i < resolved) return ch;
          if (ch === ' ' || ch === '·' || ch === '-' || ch === '\n') return ch;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');

      if (progress < 1) {
        raf = requestAnimationFrame(animate);
      } else {
        el.textContent = finalText;
      }
    };
    raf = requestAnimationFrame(animate);
  };

  if (delay > 0) {
    timer = setTimeout(run, delay);
  } else {
    run();
  }

  return () => {
    clearTimeout(timer);
    cancelAnimationFrame(raf);
  };
}
