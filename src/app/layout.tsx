import type { Metadata, Viewport } from 'next'
import ReduxProvider from '@/components/ui/ReduxProvider'
import './globals.css'

export const viewport: Viewport = {
  width: 'device-width', initialScale: 1, themeColor: '#f7f3ef',
}

export const metadata: Metadata = {
  title:       { default: 'Throne8 — Company', template: '%s | Throne8' },
  description: 'AI-powered professional networking built for scale, security, and meaningful connections. Join 50,000+ professionals.',
  keywords:    ['professional networking', 'AI', 'career', 'Throne8', 'India'],
  metadataBase: new URL('https://throne8.com'),
  openGraph: {
    type:        'website',
    url:         'https://throne8.com',
    siteName:    'Throne8',
    title:       'Throne8 — AI Professional Networking',
    description: 'AI-powered professional networking built for scale, security, and meaningful connections.',
    images:      [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Throne8' }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       'Throne8 — AI Professional Networking',
    description: 'AI-powered professional networking built for scale, security, and meaningful connections.',
    creator:     '@throne8hq',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  )
}
