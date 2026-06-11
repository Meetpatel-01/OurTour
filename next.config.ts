import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    'ais-dev-x4r2nbobkrdmhqkng65vvw-499012683099.asia-southeast1.run.app',
    'ais-pre-x4r2nbobkrdmhqkng65vvw-499012683099.asia-southeast1.run.app'
  ],
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

export default nextConfig
