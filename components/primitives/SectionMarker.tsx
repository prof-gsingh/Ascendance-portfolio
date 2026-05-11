'use client';

export function SectionMarker({
  children,
  align = 'center',
}: {
  children: React.ReactNode;
  align?: 'center' | 'left';
}) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: align === 'center' ? 'center' : 'flex-start',
      alignItems: 'center',
      gap: '24px',
    }}>
      {align === 'center' && (
        <span style={{ flex: 1, height: '1px', background: 'var(--hairline)' }} />
      )}
      <span style={{
        fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500,
        letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--brass-400)',
        whiteSpace: 'nowrap',
      }}>{children}</span>
      <span style={{ flex: 1, height: '1px', background: 'var(--hairline)' }} />
    </div>
  );
}
