'use client';

const PATHS: Record<string, React.ReactNode> = {
  arrow:   <path d="M5 12h14M13 6l6 6-6 6"/>,
  compass: <><circle cx="12" cy="12" r="10"/><polygon points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88"/></>,
  lock:    <><rect x="3" y="11" width="18" height="11" rx="1"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>,
  chart:   <><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></>,
  close:   <><path d="M6 6l12 12"/><path d="M18 6L6 18"/></>,
  grid:    <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
};

interface Props {
  name: keyof typeof PATHS;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function Icon({ name, size = 20, color = 'currentColor', strokeWidth = 1.5 }: Props) {
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {PATHS[name]}
    </svg>
  );
}
