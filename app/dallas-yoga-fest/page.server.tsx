import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dallas Yoga Fest 2025 | Radha Krishna Temple in Dallas',
  description:
    'Join Dallas Yoga Fest 2025 for 3 days of free yoga, wellness talks, sound healing, health fair, and 108 Surya Namaskar at Radha Krishna Temple, Allen, TX.',
  openGraph: {
    title: 'Dallas Yoga Fest 2025 | Radha Krishna Temple in Dallas',
    description:
      'Join Dallas Yoga Fest 2025 for 3 days of free yoga, wellness talks, sound healing, health fair, and 108 Surya Namaskar at Radha Krishna Temple, Allen, TX.',
    url: 'https://www.radhakrishnatemple.net/dallas-yoga-fest',
    siteName: 'Radha Krishna Temple',
    images: [
      {
        url: 'https://www.radhakrishnatemple.net/dallas-yoga-fest/sketch-yoga.webp',
        width: 1200,
        height: 630,
        alt: 'Dallas Yoga Fest 2025 at Radha Krishna Temple',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@RKTTemple',
    title: 'Dallas Yoga Fest 2025 | Radha Krishna Temple in Dallas',
    description:
      'Join Dallas Yoga Fest 2025 for 3 days of free yoga, wellness talks, sound healing, health fair, and 108 Surya Namaskar at Radha Krishna Temple, Allen, TX.',
    images: 'https://www.radhakrishnatemple.net/dallas-yoga-fest/sketch-yoga.webp',
  },
  alternates: {
    canonical: `https://www.radhakrishnatemple.net/dallas-yoga-fest`,
  },
};

export default function PageServer() {
  return null; // This file only holds the server-side logic for metadata
}
