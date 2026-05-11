'use client';

export function AMark({ size = 32 }: { size?: number }) {
  return (
    <span style={{
      width: size, height: size, display: 'inline-flex',
      alignItems: 'center', justifyContent: 'center',
      border: '1px solid var(--brass-400)', borderRadius: 0,
      fontFamily: 'var(--font-display)', fontWeight: 300,
      fontSize: size * 0.55, color: 'var(--brass-300)',
      letterSpacing: 0, lineHeight: 1, paddingBottom: 2,
      flexShrink: 0,
    }}>A</span>
  );
}
