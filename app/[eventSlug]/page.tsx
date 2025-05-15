// [eventSlug]/page.tsx
import { Metadata } from 'next';
import Script from 'next/script';
import { getEnhancedEventBySlug } from '@/api/events';
import EventPage from '@/modules/events/components/EventPage';

// Define proper types for our data structures
type EventDataType = {
  SeoContent?: {
    PageTitle?: string;
    MetaDescription?: string;
    Keywords?: string[];
  };
  BannerURL?: string;
  HomepageImage?: string;
  EventTitle?: string;
  EventDescription?: string;
  StartTime?: string;
  EndTime?: string;
  EventLocation?: string;
  Venue?: {
    address?: string;
    city?: string;
    country?: {
      shortName?: string;
    };
    latitude?: number;
    longitude?: number;
  };
  ContactEmail?: string;
  ContactPhoneNumber?: string;
  PricingType?: string;
  createdAt?: string;
  FAQ?: FAQItem[];
};

type FAQItem = {
  Question: string;
  Answer: string;
};

// Define the type for params according to Next.js 15 documentation
type Props = {
  params: Promise<{ eventSlug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

// Fetch metadata for SEO
async function fetchEventMeta(slug: string) {
  const baseUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'https://prod-strapi.jkyog.org/api';
  const url = `${baseUrl}/appevents?filters[EventURLSlug][$eq]=${slug}&populate[SeoContent][populate]=*&populate=*`;

  try {
    const response = await fetch(url);
    const json = await response.json();
    const event = json?.data?.[0]?.attributes as EventDataType;

    return {
      title: event?.SeoContent?.PageTitle || 'Event',
      description: event?.SeoContent?.MetaDescription || 'Event at Radhakrishna Temple',
      image: event?.BannerURL || event?.HomepageImage || 'https://radhakrishnatemple.net/images/default-meta.jpg',
      event: event, // Return the entire event object for schema
    };
  } catch (error) {
    console.error('Error fetching event data:', error);
    return {
      title: 'Event',
      description: 'Event at Radhakrishna Temple',
      image: 'https://radhakrishnatemple.net/images/default-meta.jpg',
      event: null,
    };
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // Await the params promise
  const { eventSlug } = await params;

  // Special case for robots.txt
  if (eventSlug === 'robots.txt') {
    return {
      title: 'Robots.txt',
      description: 'Robots.txt file for Radhakrishna Temple',
    };
  }

  const meta = await fetchEventMeta(eventSlug);

  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `https://radhakrishnatemple.net/${eventSlug}`,
      images: [{ url: meta.image }],
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: [meta.image],
    },
    alternates: {
      canonical: `https://radhakrishnatemple.net/${eventSlug}`,
    },
  };
}

// Helper function to strip HTML tags
function stripHtml(html: string): string {
  return html?.replace(/<[^>]*>?/gm, '') || '';
}

export default async function Page({ params }: Props) {
  // Await the params promise
  const { eventSlug } = await params;

  // Special case for robots.txt - return null so the dedicated robots.ts route can handle it
  if (eventSlug === 'robots.txt') {
    return null;
  }

  // Get enhanced event data with combined schedule and sponsorship info
  const enhancedEventData = await getEnhancedEventBySlug(eventSlug);

  // Fetch metadata for schema.org (using original fetch for backward compatibility)
  const meta = await fetchEventMeta(eventSlug);
  const event = meta.event;

  // Remove HTML tags from description for schema
  const eventDescription = stripHtml(event?.EventDescription || '');

  // Prepare Event Schema
  const eventSchema = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event?.EventTitle || meta.title,
    description: eventDescription,
    image: meta.image,
    startDate: event?.StartTime,
    endDate: event?.EndTime,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode:
      event?.EventLocation === 'In-person'
        ? 'https://schema.org/OfflineEventAttendanceMode'
        : 'https://schema.org/OnlineEventAttendanceMode',
    location:
      event?.EventLocation === 'In-person'
        ? {
            '@type': 'Place',
            name: 'Radha Krishna Temple of Dallas',
            address: {
              '@type': 'PostalAddress',
              streetAddress: event?.Venue?.address?.split(',')[0] || '',
              addressLocality: event?.Venue?.city || 'Allen',
              addressRegion: 'TX',
              postalCode: '75013',
              addressCountry: event?.Venue?.country?.shortName || 'US',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: event?.Venue?.latitude,
              longitude: event?.Venue?.longitude,
            },
          }
        : {
            '@type': 'VirtualLocation',
            url: `https://radhakrishnatemple.net/${eventSlug}`,
          },
    organizer: {
      '@type': 'Organization',
      name: 'Radha Krishna Temple',
      url: 'https://radhakrishnatemple.net',
      email: event?.ContactEmail,
      telephone: event?.ContactPhoneNumber,
    },
    offers: {
      '@type': 'Offer',
      price: event?.PricingType === 'free' ? '0' : '',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `https://radhakrishnatemple.net/${eventSlug}`,
      validFrom: event?.createdAt,
    },
  };

  // Prepare FAQ Schema
  const faqSchema =
    event?.FAQ && event.FAQ.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: event.FAQ.map((faq: FAQItem) => ({
            '@type': 'Question',
            name: faq.Question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.Answer,
            },
          })),
        }
      : null;

  // Combine schemas into an array if both exist
  const schemas = [];
  if (eventSchema) schemas.push(eventSchema);
  if (faqSchema) schemas.push(faqSchema);

  return (
    <>
      {/* Schema.org structured data */}
      <Script id="schema-script" type="application/ld+json">
        {JSON.stringify(schemas.length > 1 ? schemas : schemas[0])}
      </Script>

      {/* Pass both eventSlug and the enhanced event data to the EventPage component */}
      <EventPage eventSlug={eventSlug} initialData={enhancedEventData || undefined} />
    </>
  );
}
