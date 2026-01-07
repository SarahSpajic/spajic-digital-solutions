import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Spajic Digital Solutions | Strategic Technology Consulting',
  description: 'Transform your business with expert digital strategy, software development, and technology consulting. We help organizations navigate the digital landscape with clarity and purpose.',
  keywords: 'digital consulting, technology strategy, software development, digital transformation',
  openGraph: {
    title: 'Spajic Digital Solutions',
    description: 'Strategic Technology Consulting',
    url: 'https://spajicdigitalsolutions.com',
    siteName: 'Spajic Digital Solutions',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  )
}

