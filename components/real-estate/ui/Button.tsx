'use client';

import { Icon } from './Icon';

interface Props {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
  onClick?: () => void;
  icon?: 'arrow' | 'lock' | 'compass' | 'chart';
  href?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

const BASE: React.CSSProperties = {
  fontFamily: 'var(--font-sans)',
  fontSize: '11px',
  fontWeight: 500,
  letterSpacing: '0.18em',
  textTransform: 'uppercase',
  border: 'none',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '10px',
  whiteSpace: 'nowrap',
  textDecoration: 'none',
  transition: 'all 180ms var(--ease-out-cinema)',
};

const STYLES: Record<string, React.CSSProperties> = {
  primary: {
    ...BASE,
    background: 'var(--brass-500)',
    color: 'var(--obsidian-1000)',
    padding: '16px 28px',
    borderRadius: '2px',
    boxShadow: 'var(--shadow-inset-hairline), var(--shadow-glow-brass)',
  },
  secondary: {
    ...BASE,
    background: 'transparent',
    color: 'var(--silk-100)',
    padding: '15px 27px',
    border: '1px solid var(--silk-500)',
    borderRadius: '2px',
  },
  ghost: {
    ...BASE,
    background: 'transparent',
    color: 'var(--silk-100)',
    padding: '12px 0',
    borderBottom: '1px solid var(--hairline-brass)',
    borderRadius: 0,
  },
};

export function Button({ variant = 'primary', children, onClick, icon, href, type = 'button', disabled }: Props) {
  const style = STYLES[variant];

  const handleEnter = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget as HTMLElement;
    if (variant === 'primary')   el.style.background = 'var(--brass-400)';
    if (variant === 'secondary') { el.style.borderColor = 'var(--brass-400)'; el.style.color = 'var(--brass-400)'; }
    if (variant === 'ghost')     el.style.color = 'var(--brass-400)';
  };

  const handleLeave = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget as HTMLElement;
    if (variant === 'primary')   el.style.background = 'var(--brass-500)';
    if (variant === 'secondary') { el.style.borderColor = 'var(--silk-500)'; el.style.color = 'var(--silk-100)'; }
    if (variant === 'ghost')     el.style.color = 'var(--silk-100)';
  };

  if (href) {
    return (
      <a href={href} style={style} onMouseEnter={handleEnter} onMouseLeave={handleLeave}>
        {children}
        {icon && <Icon name={icon} size={13} />}
      </a>
    );
  }

  return (
    <button
      type={type}
      style={style}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {children}
      {icon && <Icon name={icon} size={13} />}
    </button>
  );
}
