import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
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
    ],
  },
};

export default nextConfig;
