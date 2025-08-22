import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Youth Club at Radhakrishna Temple Dallas',
  description:
    'Join RKT Youth Club for holistic youth development. Ages 13+. Learn leadership, communication, human excellence, service mindset, and career exploration. Saturday & Sunday batches available.',
  keywords: [
    'RKT Youth Club',
    'youth development program',
    'leadership training',
    'community service',
    'career exploration',
    'Radha Krishna Temple Allen',
    'youth program Dallas',
    'teen development',
    'Swami Mukundananda teachings',
    'youth leadership',
    'Hindu temple youth program',
    'teen spiritual development',
  ],
  openGraph: {
    title: 'Youth Club at RadhaKrishna Temple Dallas',
    description:
      'Holistic youth development program for ages 13+. Learn leadership, communication, human excellence, service mindset, and career exploration. Saturday & Sunday batches available.',
    url: 'https://www.radhakrishnatemple.net/youthclub',
    siteName: 'Radha Krishna Temple',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: 'https://www.radhakrishnatemple.net/youthclub/youth-club-hero.webp',
        width: 1200,
        height: 630,
        alt: 'Youth Club at Radha Krishna Temple Allen TX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@RKTTemple',
    creator: '@RKTTemple',
    title: 'RKT Youth Club 2025-2026 | Holistic Youth Development Program',
    description:
      'Holistic youth development program for ages 13+. Learn leadership, communication, human excellence, service mindset, and career exploration at Radha Krishna Temple, Allen TX.',
    images: 'https://www.radhakrishnatemple.net/youthclub/youth-club-hero.webp',
  },
  alternates: {
    canonical: 'https://radhakrishnatemple.net/youthclub',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'Education',
  classification: 'Youth Development Program',
  other: {
    'geo.region': 'US-TX',
    'geo.placename': 'Allen',
    'geo.position': '33.1031;-96.6705',
    ICBM: '33.1031, -96.6705',
  },
};

// Schema is now handled in the client component following balmukund/prem yoga pattern
export default function PageServer() {
  return null;
}
