import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'i.pinimg.com'        },
      { protocol: 'https', hostname: 'www.throne8.com'     },
    ],
    // When you move to your own CDN, add hostname here
    formats: ['image/avif', 'image/webp'],
  },

  // Security + performance headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options',    value: 'nosniff'          },
          { key: 'X-Frame-Options',            value: 'DENY'             },
          { key: 'X-XSS-Protection',           value: '1; mode=block'   },
          { key: 'Referrer-Policy',            value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy',         value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        // Cache static assets aggressively
        source: '/static/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ]
  },

  // Compress responses
  compress: true,

  // Strict TypeScript + ESLint in CI
  typescript:  { ignoreBuildErrors: false },
}

export default nextConfig
