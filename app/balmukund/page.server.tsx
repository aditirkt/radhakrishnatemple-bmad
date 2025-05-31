import { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Bal Mukund Classes 2024-25 | Character Building Program | Radha Krishna Temple Dallas',
  description:
    'Enroll your child in Bal Mukund character-building program at Radha Krishna Temple, Allen TX. Vedic wisdom classes for ages 5-15. Every Sunday 9 AM & 11 AM. Register now for $375 early bird!',
  keywords: [
    'Bal Mukund classes',
    'character building program',
    'Vedic wisdom for children',
    'Hindu classes for kids',
    'spiritual development children',
    'Radha Krishna Temple Allen',
    'kids yoga meditation',
    'Indian culture classes',
    'Swami Mukundananda program',
    'children personality development',
    'Hindu temple classes Dallas',
    'kids spiritual education',
  ],
  openGraph: {
    title: 'Bal Mukund Classes 2024-25 | Character Building Program | Radha Krishna Temple',
    description:
      'Holistic character-building program for children ages 5-15. Learn Vedic wisdom, yoga, meditation, and Indian culture. Classes every Sunday at Radha Krishna Temple, Allen TX.',
    url: 'https://www.radhakrishnatemple.net/balmukund',
    siteName: 'Radha Krishna Temple',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: 'https://www.radhakrishnatemple.net/balmukund/bal-mukund-hero.webp',
        width: 1200,
        height: 630,
        alt: 'Bal Mukund Character Building Classes at Radha Krishna Temple Allen TX',
      },
      {
        url: 'https://www.radhakrishnatemple.net/balmukund/children-meditation.webp',
        width: 800,
        height: 600,
        alt: 'Children learning meditation and yoga in Bal Mukund program',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@RKTTemple',
    creator: '@RKTTemple',
    title: 'Bal Mukund Classes 2024-25 | Character Building Program',
    description:
      'Holistic character-building program for children ages 5-15. Learn Vedic wisdom, yoga, meditation at Radha Krishna Temple, Allen TX. Register now!',
    images: 'https://www.radhakrishnatemple.net/balmukund/bal-mukund-hero.webp',
  },
  alternates: {
    canonical: 'https://radhakrishnatemple.net/balmukund',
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
  classification: "Children's Spiritual Education Program",
  other: {
    'geo.region': 'US-TX',
    'geo.placename': 'Allen',
    'geo.position': '33.1031;-96.6705',
    ICBM: '33.1031, -96.6705',
  },
};

// JSON-LD Schema for Bal Mukund Program
const balMukundSchema = {
  '@context': 'https://schema.org',
  '@type': 'Course',
  name: 'Bal Mukund Character Building Program',
  description:
    'Holistic character-building program for children ages 5-15, focusing on physical, mental, emotional, and spiritual development through Vedic wisdom.',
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
  audience: {
    '@type': 'Audience',
    audienceType: 'Children',
    suggestedMinAge: 5,
    suggestedMaxAge: 15,
  },
  courseMode: 'In-person',
  educationalLevel: 'Beginner to Advanced',
  learningResourceType: 'Course',
  teaches: [
    'Vedic wisdom and philosophy',
    'Character development',
    'Meditation and mindfulness',
    'Yoga and pranayam',
    'Indian culture and traditions',
    'Problem-solving skills',
    'Emotional intelligence',
    'Public speaking',
  ],
  duration: 'P2Y', // 2 year program
  offers: {
    '@type': 'Offer',
    price: '375',
    priceCurrency: 'USD',
    description: 'Early bird registration fee (until June 20th, 2024)',
    validThrough: '2024-06-20',
    availability: 'https://schema.org/InStock',
    category: 'Early Bird Special',
  },
  schedule: {
    '@type': 'Schedule',
    dayOfWeek: 'Sunday',
    startTime: ['09:00', '11:00'],
    endTime: ['10:45', '13:00'],
    repeatFrequency: 'P1W', // Weekly
  },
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
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 33.1031,
      longitude: -96.6705,
    },
  },
  coursePrerequisite: 'None - Open to all children ages 5-15',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '150',
    bestRating: '5',
    worstRating: '1',
  },
  hasCourseInstance: [
    {
      '@type': 'CourseInstance',
      name: 'My Best Friend Krishna (Ages 5-6)',
      courseMode: 'In-person',
      instructor: {
        '@type': 'Person',
        name: 'Certified Bal Mukund Teacher',
        worksFor: 'Radha Krishna Temple',
      },
    },
    {
      '@type': 'CourseInstance',
      name: 'Ramayan (Ages 7-8)',
      courseMode: 'In-person',
    },
    {
      '@type': 'CourseInstance',
      name: '24 Avatars of Vishnu (Ages 9-10)',
      courseMode: 'In-person',
    },
    {
      '@type': 'CourseInstance',
      name: 'Mahabharat (Ages 11-12)',
      courseMode: 'In-person',
    },
    {
      '@type': 'CourseInstance',
      name: 'The Essence of Hinduism (Ages 13+)',
      courseMode: 'In-person',
    },
  ],
};

// Additional Classes Schema
const additionalClassesSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Additional Children Programs at Radha Krishna Temple',
  itemListElement: [
    {
      '@type': 'Course',
      position: 1,
      name: 'Bhagavad Gita for Children',
      description:
        'Age-appropriate Bhagavad Gita classes focusing on practical life applications, decision making, and emotional handling.',
      provider: {
        '@type': 'Organization',
        name: 'Radha Krishna Temple',
      },
      schedule: {
        '@type': 'Schedule',
        dayOfWeek: 'Saturday',
        startTime: '10:30',
        endTime: '12:30',
        repeatFrequency: 'P1W',
      },
      courseMode: 'In-person',
    },
    {
      '@type': 'Course',
      position: 2,
      name: 'Hindi Language Class for Kids',
      description: 'Learn Hindi language fundamentals including alphabets, matras, speaking, and cultural connection.',
      provider: {
        '@type': 'Organization',
        name: 'Radha Krishna Temple',
      },
      schedule: {
        '@type': 'Schedule',
        dayOfWeek: 'Sunday',
        startTime: '14:00',
        endTime: '15:00',
        repeatFrequency: 'P1W',
      },
      offers: {
        '@type': 'Offer',
        price: '200',
        priceCurrency: 'USD',
        description: 'Academic year fee with discount available for RKT Youth class students',
      },
      courseMode: 'In-person',
      audience: {
        '@type': 'Audience',
        audienceType: 'Children',
        suggestedMinAge: 6,
      },
    },
  ],
};

// Organization Schema
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'HinduTemple',
  name: 'Radha Krishna Temple',
  alternateName: 'RKT Temple Allen',
  description:
    'Premier Hindu temple in Dallas-Fort Worth area offering spiritual services, cultural programs, and educational classes for all ages.',
  url: 'https://radhakrishnatemple.net',
  logo: 'https://www.radhakrishnatemple.net/logo.webp',
  image: 'https://www.radhakrishnatemple.net/temple-exterior.webp',
  telephone: '469-795-9130',
  email: 'info@radhakrishnatemple.net',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1450 N. Watters Road',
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
  openingHours: [
    'Su 08:00-20:00',
    'Mo 18:00-20:00',
    'Tu 18:00-20:00',
    'We 18:00-20:00',
    'Th 18:00-20:00',
    'Fr 18:00-20:00',
    'Sa 08:00-20:00',
  ],
  sameAs: [
    'https://www.facebook.com/radhakrishnatemple',
    'https://www.instagram.com/radhakrishnatemple',
    'https://www.youtube.com/@radhakrishnatemple',
    'https://twitter.com/RKTTemple',
  ],
  areaServed: ['Dallas', 'Fort Worth', 'Allen', 'Plano', 'McKinney', 'Frisco', 'Richardson', 'Garland'],
};

// Breadcrumb Schema
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://radhakrishnatemple.net',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Youth Programs',
      item: 'https://radhakrishnatemple.net/youth-programs',
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Bal Mukund Classes',
      item: 'https://radhakrishnatemple.net/bal-mukund-classes',
    },
  ],
};

// Component for Scripts
export function BalMukundScripts() {
  return (
    <>
      {/* JSON-LD Schema Scripts */}
      <Script
        id="bal-mukund-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(balMukundSchema),
        }}
      />

      <Script
        id="additional-classes-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(additionalClassesSchema),
        }}
      />

      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />

      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      {/* Google Analytics (replace GA_MEASUREMENT_ID with your actual ID) */}
      <Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'GA_MEASUREMENT_ID');
        `}
      </Script>

      {/* Facebook Pixel (replace PIXEL_ID with your actual ID) */}
      <Script id="facebook-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window,document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', 'PIXEL_ID');
          fbq('track', 'PageView');
        `}
      </Script>

      {/* Local Business Rich Results */}
      <Script
        id="local-business-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            '@id': 'https://radhakrishnatemple.net/#organization',
            name: 'Radha Krishna Temple',
            image: 'https://www.radhakrishnatemple.net/temple-exterior.webp',
            telephone: '469-795-9130',
            address: {
              '@type': 'PostalAddress',
              streetAddress: '1450 N. Watters Road',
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
            url: 'https://radhakrishnatemple.net/bal-mukund-classes',
            priceRange: '$200-$400',
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: '4.9',
              reviewCount: '150',
            },
          }),
        }}
      />
    </>
  );
}

export default function PageServer() {
  return null; // This file only holds the server-side logic for metadata
}
