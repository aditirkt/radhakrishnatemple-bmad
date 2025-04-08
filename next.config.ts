// next.config.ts or next.config.js (you're using TypeScript)
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // existing config ...

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: '/test',
        destination: '/',
      },
    ];
  },

  async redirects() {
    return [
      {
        source: '/donation/upcoming-events',
        destination: '/upcomingevents',
        permanent: true,
      },
    ];
  },

  assetPrefix: process.env.NEXT_PUBLIC_IMAGE_URL,

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'emvwdhfyfxgwkwcadhsy.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'wzmznkipskvjgzzagzap.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'd11n2py6p6cfxh.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: 'radhakrishnatemple2-0.vercel.app',
      },
      {
        protocol: 'https',
        hostname: 'radhakrishnatemple.net',
      },
    ],
  },
};

export default nextConfig;
