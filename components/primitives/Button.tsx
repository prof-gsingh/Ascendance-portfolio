'use client';
import Link from 'next/link';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

const SIZES = {
  sm: { padding: '12px 22px', fontSize: '11px' },
  md: { padding: '16px 28px', fontSize: '11px' },
  lg: { padding: '20px 36px', fontSize: '12px' },
};

const BASE: React.CSSProperties = {
  fontFamily: 'var(--font-sans)',
  fontWeight: 500,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  border: 'none',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '14px',
  transition: 'all 220ms var(--ease-out-cinema)',
  borderRadius: '0px',
  whiteSpace: 'nowrap',
  textDecoration: 'none',
};

function getStyle(variant: ButtonVariant, size: ButtonSize): React.CSSProperties {
  const s = SIZES[size];
  if (variant === 'primary') {
    return { ...BASE, ...s, background: 'var(--brass-500)', color: 'var(--obsidian-1000)', boxShadow: 'var(--shadow-inset-hairline)' };
  }
  if (variant === 'secondary') {
    const [pt, pr] = s.padding.split(' ');
    return { ...BASE, fontSize: s.fontSize, padding: `calc(${pt} - 1px) calc(${pr} - 1px)`, background: 'transparent', color: 'var(--silk-100)', border: '1px solid var(--silk-500)' };
  }
  return { ...BASE, fontSize: s.fontSize, padding: '14px 0', background: 'transparent', color: 'var(--silk-100)', borderBottom: '1px solid var(--hairline-brass)' };
}

function handleEnter(e: React.MouseEvent<HTMLElement>, variant: ButtonVariant) {
  const el = e.currentTarget as HTMLElement;
  if (variant === 'primary') el.style.background = 'var(--brass-400)';
  if (variant === 'secondary') { el.style.borderColor = 'var(--brass-400)'; el.style.color = 'var(--brass-400)'; }
  if (variant === 'ghost') { el.style.color = 'var(--brass-400)'; (el.style as any).borderColor = 'var(--brass-400)'; }
}

function handleLeave(e: React.MouseEvent<HTMLElement>, variant: ButtonVariant) {
  const el = e.currentTarget as HTMLElement;
  if (variant === 'primary') el.style.background = 'var(--brass-500)';
  if (variant === 'secondary') { el.style.borderColor = 'var(--silk-500)'; el.style.color = 'var(--silk-100)'; }
  if (variant === 'ghost') { el.style.color = 'var(--silk-100)'; (el.style as any).borderColor = 'var(--hairline-brass)'; }
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  href,
  arrow = true,
  type = 'button',
  style: extraStyle,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  arrow?: boolean;
  type?: 'button' | 'submit';
  style?: React.CSSProperties;
}) {
  const style = { ...getStyle(variant, size), ...extraStyle };
  const inner = (
    <>
      {children}
      {arrow && <span style={{ fontSize: '14px', letterSpacing: 0, transform: 'translateY(-1px)' }}>→</span>}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        style={style}
        onMouseEnter={e => handleEnter(e as any, variant)}
        onMouseLeave={e => handleLeave(e as any, variant)}
      >{inner}</Link>
    );
  }
  return (
    <button
      type={type}
      style={style}
      onClick={onClick}
      onMouseEnter={e => handleEnter(e, variant)}
      onMouseLeave={e => handleLeave(e, variant)}
    >{inner}</button>
  );
}
