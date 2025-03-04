import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  // eslint-disable-next-line @typescript-eslint/require-await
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
  // eslint-disable-next-line @typescript-eslint/require-await
  async rewrites() {
    return [
      {
        source: '/test',
        destination: '/',
      },
    ];
  },
};

export default nextConfig;
