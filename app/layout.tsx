// app/layout.tsx
import './globals.css';
import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/react';
import { Sora } from 'next/font/google';

const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });

export const metadata: Metadata = {
  title: 'GRID — The world’s largest network of intelligence',
  description:
    'Sentient’s GRID routes, combines and coordinates agents, models and data to deliver AGI-level answers through Sentient Chat.',
  openGraph: {
    title: 'GRID — The world’s largest network of intelligence',
    description:
      'Orchestrated intelligence. Expert workflows, recursive atomization and token-level routing.',
    images: ['/images/og-grid.png'],
  },
  icons: { icon: '/favicon.ico' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={sora.variable}>
      <body className="antialiased bg-bg text-fg">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
