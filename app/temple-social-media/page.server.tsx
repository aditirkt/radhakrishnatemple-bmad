import { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Connect with Radha Krishna Temple | Social Media & Latest Videos',
  description:
    'Follow Radha Krishna Temple of Dallas on Facebook, Instagram, YouTube & more. Watch recent reels, photos, and videos. Stay connected with divine updates, events, and kirtans.',
  keywords: [
    'Digital Media',
    'Radha Krishna Temple social media',
    'RKT Dallas Facebook',
    'temple Instagram',
    'Hindu temple YouTube',
    'spiritual content',
    'temple events',
    'devotional videos',
    'kirtans',
    'satsangs',
  ],
  openGraph: {
    title: 'Connect with Radha Krishna Temple | Social Media & Latest Videos',
    description:
      'Follow Radha Krishna Temple of Dallas on Facebook, Instagram, YouTube & more. Watch recent reels, photos, and videos. Stay connected with divine updates, events, and kirtans.',
    url: 'https://www.radhakrishnatemple.net/temple-social-media',
    siteName: 'Radha Krishna Temple',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: 'https://d11n2py6p6cfxh.cloudfront.net/299613428_982120355915560_155077771412872010_n_35246798c1.jpg',
        width: 1200,
        height: 630,
        alt: 'Radha Krishna Temple Social Media',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@RKT_Dallas',
    creator: '@RKT_Dallas',
    title: 'Connect with Radha Krishna Temple | Social Media & Latest Videos',
    description: 'Follow us on Facebook, Instagram, YouTube & more. Watch recent reels, photos, and videos.',
    images: 'https://d11n2py6p6cfxh.cloudfront.net/299613428_982120355915560_155077771412872010_n_35246798c1.jpg',
  },
  alternates: {
    canonical: 'https://radhakrishnatemple.net/temple-social-media',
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
};

// FAQ Schema
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Where can I find Radha Krishna Temple of Dallas on social media?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You can stay connected with Radha Krishna Temple of Dallas through our official social media pages: Facebook: https://www.facebook.com/RadhaKrishnaTempleofDallas, Instagram: https://www.instagram.com/rkt_dallas/, X (Twitter): https://x.com/RKT_Dallas, LinkedIn: https://www.linkedin.com/company/radhakrishnatempleofdallas/, and YouTube: https://www.youtube.com/@RadhaKrishnaTempleDallasTX.',
      },
    },
    {
      '@type': 'Question',
      name: 'What type of content does the temple share on social media?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The temple shares devotional videos, Instagram Reels, bhajans, event updates, kirtans, satsangs, and inspirational messages to help devotees stay spiritually connected.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I watch temple events online?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes, many temple events and celebrations are live-streamed or shared on our YouTube and Facebook pages. Subscribe to our channels to stay notified about upcoming broadcasts.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can I stay connected with the temple if I live far away?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "If you live outside the Dallas area, you can still participate virtually by following our temple's social media channels. We regularly post event recordings, discourses, and spiritual messages to help devotees connect with divinity wherever they are.",
      },
    },
  ],
};

// Event Schema
const eventSchema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Connect with Radha Krishna Temple on Social Media',
  startDate: '2025-10-01T00:00:00-06:00',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
  location: {
    '@type': 'VirtualLocation',
    url: 'https://www.radhakrishnatemple.net/temple-social-media',
  },
  description:
    'Stay connected with Radha Krishna Temple of Dallas through our active social media presence. Follow us on Facebook, Instagram, YouTube, X, and LinkedIn for devotional content, temple updates, spiritual inspiration, and more.',
  image: ['https://d11n2py6p6cfxh.cloudfront.net/299613428_982120355915560_155077771412872010_n_35246798c1.jpg'],
  organizer: {
    '@type': 'Organization',
    name: 'Radha Krishna Temple of Dallas',
    url: 'https://www.radhakrishnatemple.net',
  },
};

// Component for Scripts
export function SocialMediaSchemas() {
  return (
    <>
      {/* FAQ Schema */}
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      {/* Event Schema */}
      <Script
        id="event-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventSchema),
        }}
      />
    </>
  );
}

export default function PageServer() {
  return null;
}
