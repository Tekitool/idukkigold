import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    // 90 is whitelisted for hero/feature imagery that must stay crystal-sharp;
    // everything else uses the default 75.
    qualities: [75, 90],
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
