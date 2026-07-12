import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    // Local SVG placeholders are served via <img>; raster assets are local.
    remotePatterns: [],
  },
  async redirects() {
    return [
      /* Friendly flagship alias → canonical product URL */
      { source: '/roasticoco', destination: '/products/roasticoco', permanent: true },
    ]
  },
}

export default nextConfig
