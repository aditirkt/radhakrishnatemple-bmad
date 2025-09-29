import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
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
      // Add this specific redirect
      {
        source: '/donation/upcoming-events',
        destination: '/upcomingevents',
        permanent: true,
      },
      // Keep your existing redirects
      {
        source: '/upcomingevents',
        destination: '/upcoming-events',
        permanent: true,
      },
      {
        source: '/donation/:slug*',
        destination: '/:slug*',
        permanent: true,
      },
    ];
  },

  assetPrefix: process.env.NODE_ENV === "production" ? "https://ytt-jkyog.vercel.app" : "",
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
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
    ],
  },
};

export default nextConfig;
