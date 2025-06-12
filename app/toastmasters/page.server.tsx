import { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'RKT Toastmasters Junior Gavel Club | Public Speaking Program | Radha Krishna Temple Dallas',
  description:
    'Join our Toastmasters Junior Gavel Club at Radha Krishna Temple, Allen TX. Public speaking and leadership program for middle and high school students. Classes every Saturday.',
  keywords: [
    'Toastmasters Junior Gavel Club',
    'public speaking for kids',
    'leadership development',
    'youth communication skills',
    'Radha Krishna Temple Allen',
    'public speaking classes',
    'youth leadership program',
    'communication skills for students',
    'presentation skills',
    'confidence building',
    'Hindu temple classes Dallas',
    'youth development program',
  ],
  openGraph: {
    title: 'RKT Toastmasters Junior Gavel Club | Public Speaking Program | Radha Krishna Temple',
    description:
      'Public speaking and leadership program for middle and high school students. Learn to communicate with confidence and clarity. Classes every Saturday at Radha Krishna Temple, Allen TX.',
    url: 'https://www.radhakrishnatemple.net/toastmasters',
    siteName: 'Radha Krishna Temple',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: 'https://www.radhakrishnatemple.net/toastmasters/toastmasters-hero.webp',
        width: 1200,
        height: 630,
        alt: 'RKT Toastmasters Junior Gavel Club at Radha Krishna Temple Allen TX',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@RKTTemple',
    creator: '@RKTTemple',
    title: 'RKT Toastmasters Junior Gavel Club | Public Speaking Program',
    description:
      'Public speaking and leadership program for middle and high school students at Radha Krishna Temple, Allen TX. Register now!',
    images: 'https://www.radhakrishnatemple.net/toastmasters/toastmasters-hero.webp',
  },
  alternates: {
    canonical: 'https://radhakrishnatemple.net/toastmasters',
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
  classification: 'Youth Leadership Development Program',
  other: {
    'geo.region': 'US-TX',
    'geo.placename': 'Allen',
    'geo.position': '33.1031;-96.6705',
    ICBM: '33.1031, -96.6705',
  },
};

// JSON-LD Schema for Toastmasters Program
const toastmastersSchema = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'RKT Toastmasters Junior Gavel Club Program',
  description:
    'Public speaking and leadership program for middle and high school students, focusing on communication skills, confidence building, and leadership development.',
  provider: {
    '@type': 'Organization',
    name: 'Radha Krishna Temple',
    url: 'https://radhakrishnatemple.net',
    logo: 'https://www.radhakrishnatemple.net/logo.webp',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1292, Bossy Boots Dr',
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
  audience: {
    '@type': 'Audience',
    audienceType: 'Youth',
    suggestedMinAge: 11,
    suggestedMaxAge: 18,
  },
  courseMode: 'In-person',
  educationalLevel: 'Beginner to Advanced',
  learningResourceType: 'Course',
  teaches: [
    'Public speaking',
    'Leadership skills',
    'Communication techniques',
    'Confidence building',
    'Presentation skills',
    'Critical thinking',
    'Peer evaluation',
    'Impromptu speaking',
  ],
  duration: 'P1Y', // 1 year program

  schedule: {
    '@type': 'Schedule',
    dayOfWeek: 'Saturday',
    startTime: ['10:30', '12:00'],
    endTime: ['11:30', '13:00'],
    repeatFrequency: 'P2W', // Bi-weekly
  },
  location: {
    '@type': 'Place',
    name: 'Radha Krishna Temple Wellness Center',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1292, Bossy Boots Dr',
      addressLocality: 'Allen',
      addressRegion: 'TX',
      postalCode: '75013',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 33.1031,
      longitude: -96.6705,
    },
  },
  coursePrerequisite: 'None - Open to all middle and high school students',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '50',
    bestRating: '5',
    worstRating: '1',
  },
  hasCourseInstance: [
    {
      '@type': 'CourseInstance',
      name: 'Level 1: Foundations (Beginner)',
      courseMode: 'In-person',
      instructor: {
        '@type': 'Person',
        name: 'Certified Toastmasters Instructor',
        worksFor: 'Radha Krishna Temple',
      },
    },
    {
      '@type': 'CourseInstance',
      name: 'Level 2: Emerging Communicators',
      courseMode: 'In-person',
    },
    {
      '@type': 'CourseInstance',
      name: 'Level 3: Confident Speakers',
      courseMode: 'In-person',
    },
  ],
};

export function ToastmastersScripts() {
  return (
    <>
      <Script
        id="toastmasters-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toastmastersSchema) }}
      />
    </>
  );
}

export default function PageServer() {
  return <ToastmastersScripts />;
}
