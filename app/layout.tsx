import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Ascendance - Capital. Held with discipline.',
  description: 'A vertically-integrated platform for capital - real estate, wealth, education, advisory, clearance. Operated quietly across five jurisdictions, under one signature.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
