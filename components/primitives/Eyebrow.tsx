'use client';

export function Eyebrow({
  children,
  color = 'var(--brass-400)',
  dot = true,
}: {
  children: React.ReactNode;
  color?: string;
  dot?: boolean;
}) {
  return (
    <div style={{
      fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500,
      letterSpacing: '0.18em', textTransform: 'uppercase', color,
      display: 'inline-flex', alignItems: 'center', gap: '12px',
    }}>
      {dot && <span style={{ width: '24px', height: '1px', background: color }} />}
      {children}
    </div>
  );
}
