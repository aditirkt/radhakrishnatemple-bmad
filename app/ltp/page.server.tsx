//   --- app/ltp/page.server.tsx

import { Metadata } from 'next';

export const metadata: Metadata = {
  title:
    'Join the Life Transformation Program with Swami Mukundananda – Discover Inner Bliss at Radha Krishna Temple in Dallas.',
  description:
    "Embark on a journey of self-discovery with Swami Mukundananda's Life Transformation Program. Experience Yoga & Pranayam, devotional Kirtans, and unlock divine bliss within you.",
  openGraph: {
    title:
      'Join the Life Transformation Program with Swami Mukundananda – Discover Inner Bliss at Radha Krishna Temple in Dallas.',
    description:
      "Embark on a journey of self-discovery with Swami Mukundananda's Life Transformation Program. Experience Yoga & Pranayam, devotional Kirtans, and unlock divine bliss within you.",
    url: 'https://www.radhakrishnatemple.net/dallas-ltp-with-swami-mukundananda',
    siteName: 'Radha Krishna Temple',
    images: [
      {
        url: 'https://www.radhakrishnatemple.net/dallas-ltp-with-swami-mukundananda/images/Swamiji.JPG',
        width: 1200,
        height: 630,
        alt: 'Swami Mukundananda Life Transformation Program',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@RKTTemple',
    title:
      'Join the Life Transformation Program with Swami Mukundananda – Discover Inner Bliss at Radha Krishna Temple in Dallas.',
    description:
      "Embark on a journey of self-discovery with Swami Mukundananda's Life Transformation Program. Experience Yoga & Pranayam, devotional Kirtans, and unlock divine bliss within you.",
    images: 'https://www.radhakrishnatemple.net/dallas-ltp-with-swami-mukundananda/images/Swamiji.JPG',
  },
  alternates: {
    canonical: 'https://www.radhakrishnatemple.net/dallas-ltp-with-swami-mukundananda',
  },
  keywords: [
    'Life Transformation Program in Dallas',
    'Life Transformation Program 2025 in Dallas',
    'Life transformation with Swami Mukundananda in Dallas',
  ],
};

export default function PageServer() {
  return null; // Metadata only page
}
