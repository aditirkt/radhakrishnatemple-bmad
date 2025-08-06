import { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'RKT Youth Club 2025-2026 | Holistic Youth Development Program | Radha Krishna Temple Dallas',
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
    title: 'RKT Youth Club 2025-2026 | Holistic Youth Development Program | Radha Krishna Temple',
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
        alt: 'RKT Youth Club Holistic Youth Development Program at Radha Krishna Temple Allen TX',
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

// JSON-LD Schema for RKT Youth Club Program
const youthClubSchema = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'RKT Youth Club Holistic Youth Development Program',
  description:
    'Holistic youth development program for ages 13+ focusing on leadership, communication, human excellence, service mindset, and career exploration.',
  provider: {
    '@type': 'Organization',
    name: 'Radha Krishna Temple',
    url: 'https://radhakrishnatemple.net',
    logo: 'https://www.radhakrishnatemple.net/logo.webp',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1450 N. Watters Road',
      addressLocality: 'Allen',
      addressRegion: 'TX',
      postalCode: '75013',
      addressCountry: 'US',
    },
    telephone: '469-795-9130',
    sameAs: [
      'https://www.facebook.com/radhakrishnatemple',
      'https://www.instagram.com/radhakrishnatemple',
      'https://www.youtube.com/@radhakrishnatemple',
    ],
  },
  coursePrerequisites: 'Youth 13+ years',
  educationalLevel: 'High School',
  timeRequired: 'P1H30M',
  courseMode: 'Offline',
  location: {
    '@type': 'Place',
    name: 'Radha Krishna Temple',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1450 N. Watters Road',
      addressLocality: 'Allen',
      addressRegion: 'TX',
      postalCode: '75013',
      addressCountry: 'US',
    },
  },
  startDate: '2025-08-16',
  endDate: '2026-05-31',
  schedule: [
    {
      '@type': 'Schedule',
      byDay: 'Saturday',
      startTime: '14:30',
      endTime: '16:00',
    },
    {
      '@type': 'Schedule',
      byDay: 'Sunday',
      startTime: '10:30',
      endTime: '12:00',
    },
  ],
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
};

export function YouthClubScripts() {
  return (
    <>
      <Script
        id="youth-club-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(youthClubSchema),
        }}
      />
    </>
  );
}

export default function PageServer() {
  return <YouthClubScripts />;
}
