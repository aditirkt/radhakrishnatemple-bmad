import { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Janmashtami Celebrations 2025 | Radha Krishna Temple Dallas',
  description:
    "Celebrate Krishna Janmashtami 2025, Aug 14–17 at Radha Krishna Temple Dallas! Enjoy Dahi Handi, Abhishek, Midnight Aarti, Krishna Leelas, Live Kirtans, Satsang & kids' fun!",
  keywords:
    'Janmasthmi, Janamastami, Janmastmi, Janamastmi, Krishna Janmastami, Janmastami, Janamashtami, Janmastmi, Janmashtami 2025, Krishna Janmashtami 2025, Janmashtami Puja vidhi, Janmasthami, How to celebrate Janmashtami at home, Janmashtami 2025 in Dallas, Lord Krishna, cultural programs, bhajans, kids activities, fancy dress competition, temple events, Dahi Handi, Abhishek, Midnight Aarti, Krishna Leelas, Live Kirtans, Satsang',
  openGraph: {
    title: 'Janmashtami Celebrations 2025 | Radha Krishna Temple Dallas',
    description:
      "Celebrate Krishna Janmashtami 2025, Aug 14–17 at Radha Krishna Temple Dallas! Enjoy Dahi Handi, Abhishek, Midnight Aarti, Krishna Leelas, Live Kirtans, Satsang & kids' fun!",
    images: ['https://www.radhakrishnatemple.net/janmashtami/banner.jpeg'],
    type: 'website',
    url: 'https://www.radhakrishnatemple.net/janmashtami',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Janmashtami Celebrations 2025 | Radha Krishna Temple Dallas',
    description: 'Celebrate Krishna Janmashtami 2025, Aug 14–17 at Radha Krishna Temple Dallas!',
    images: ['https://www.radhakrishnatemple.net/janmashtami/banner.jpeg'],
  },
  alternates: {
    canonical: 'https://www.radhakrishnatemple.net/janmashtami',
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
  category: 'Religious Event',
  classification: 'Hindu Festival Celebration',
  other: {
    'geo.region': 'US-TX',
    'geo.placename': 'Dallas',
    'geo.position': '33.1031;-96.6705',
    ICBM: '33.1031, -96.6705',
  },
};

// JSON-LD Schema for Janmashtami Event
const janmashtamiSchema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Janmashtami Celebrations 2025',
  description:
    "Celebrate Krishna Janmashtami 2025, Aug 14–17 at Radha Krishna Temple Dallas! Enjoy Dahi Handi, Abhishek, Midnight Aarti, Krishna Leelas, Live Kirtans, Satsang & kids' fun!",
  startDate: '2025-08-14T00:00:00-05:00',
  endDate: '2025-08-17T23:59:59-05:00',
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  organizer: {
    '@type': 'Organization',
    name: 'Radha Krishna Temple Dallas',
    url: 'https://www.radhakrishnatemple.net',
    logo: 'https://www.radhakrishnatemple.net/logo.webp',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1450 North Watters Road',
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
  location: {
    '@type': 'Place',
    name: 'Radha Krishna Temple Dallas',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1450 North Watters Road',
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
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    validFrom: '2025-01-01T00:00:00-05:00',
  },
  performer: {
    '@type': 'Organization',
    name: 'Radha Krishna Temple Dallas',
  },
  audience: {
    '@type': 'Audience',
    audienceType: 'All Ages',
  },
  category: 'Religious Festival',
  keywords: [
    'Janmashtami',
    'Krishna Janmashtami',
    'Hindu Festival',
    'Dahi Handi',
    'Abhishek',
    'Midnight Aarti',
    'Krishna Leelas',
    'Live Kirtans',
    'Satsang',
    'Cultural Programs',
    'Bhajans',
    'Kids Activities',
    'Fancy Dress Competition',
  ],
  subEvent: [
    {
      '@type': 'Event',
      name: 'Dahi Handi Celebration',
      startDate: '2025-08-14T10:00:00-05:00',
      endDate: '2025-08-14T12:00:00-05:00',
      description: 'Traditional Dahi Handi celebration for kids and adults',
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      organizer: {
        '@type': 'Organization',
        name: 'Radha Krishna Temple Dallas',
        url: 'https://www.radhakrishnatemple.net',
        logo: 'https://www.radhakrishnatemple.net/logo.webp',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1450 North Watters Road',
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
      location: {
        '@type': 'Place',
        name: 'Radha Krishna Temple Dallas',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1450 North Watters Road',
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
      performer: {
        '@type': 'Organization',
        name: 'Radha Krishna Temple Dallas',
      },
    },
    {
      '@type': 'Event',
      name: 'Abhishek Ceremony',
      startDate: '2025-08-14T18:00:00-05:00',
      endDate: '2025-08-14T20:00:00-05:00',
      description: 'Sacred Abhishek ceremony for Lord Krishna',
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      organizer: {
        '@type': 'Organization',
        name: 'Radha Krishna Temple Dallas',
        url: 'https://www.radhakrishnatemple.net',
        logo: 'https://www.radhakrishnatemple.net/logo.webp',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1450 North Watters Road',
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
      location: {
        '@type': 'Place',
        name: 'Radha Krishna Temple Dallas',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1450 North Watters Road',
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
      performer: {
        '@type': 'Organization',
        name: 'Radha Krishna Temple Dallas',
      },
    },
    {
      '@type': 'Event',
      name: 'Midnight Aarti',
      startDate: '2025-08-14T23:30:00-05:00',
      endDate: '2025-08-15T01:00:00-05:00',
      description: "Special midnight aarti celebrating Krishna's birth",
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      organizer: {
        '@type': 'Organization',
        name: 'Radha Krishna Temple Dallas',
        url: 'https://www.radhakrishnatemple.net',
        logo: 'https://www.radhakrishnatemple.net/logo.webp',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1450 North Watters Road',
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
      location: {
        '@type': 'Place',
        name: 'Radha Krishna Temple Dallas',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1450 North Watters Road',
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
      performer: {
        '@type': 'Organization',
        name: 'Radha Krishna Temple Dallas',
      },
    },
    {
      '@type': 'Event',
      name: 'Krishna Leelas & Cultural Programs',
      startDate: '2025-08-15T10:00:00-05:00',
      endDate: '2025-08-17T22:00:00-05:00',
      description: "Dramatic performances of Krishna's divine pastimes and cultural programs",
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      organizer: {
        '@type': 'Organization',
        name: 'Radha Krishna Temple Dallas',
        url: 'https://www.radhakrishnatemple.net',
        logo: 'https://www.radhakrishnatemple.net/logo.webp',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1450 North Watters Road',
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
      location: {
        '@type': 'Place',
        name: 'Radha Krishna Temple Dallas',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1450 North Watters Road',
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
      performer: {
        '@type': 'Organization',
        name: 'Radha Krishna Temple Dallas',
      },
    },
  ],
};

export function JanmashtamiScripts() {
  return (
    <>
      <Script
        id="janmashtami-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(janmashtamiSchema) }}
      />
    </>
  );
}

export default function PageServer() {
  return <JanmashtamiScripts />;
}
