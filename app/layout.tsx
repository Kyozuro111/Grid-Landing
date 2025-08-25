// app/layout.tsx
import './globals.css'
import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/react'
import { Sora, Inter } from 'next/font/google'

const sora = Sora({ subsets: ['latin'], variable: '--font-sora', weight: ['400','600','700','800'] })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'GRID — The world’s largest network of intelligence',
  description:
    'GRID routes, combines and coordinates agents, models, tools and data to deliver AGI-level results. Open, community-owned and funded.',
  openGraph: {
    title: 'GRID — The world’s largest network of intelligence',
    description:
      'Queries are split, routed, enriched, then merged into the best answer. Open-source AGI begins here.',
    images: ['/images/og-grid.png'],
  },
  icons: { icon: '/favicon.ico' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
