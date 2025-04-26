// utils/strapi-seo.ts
import { Metadata } from 'next';

// Removed unused EventData import

// Base site config
export const siteConfig = {
  name: 'Radha Krishna Temple Dallas',
  description: 'Radha Krishna Temple Dallas - Spiritual events, yoga classes, and community gatherings',
  url: 'https://radhakrishnatemple.org',
  defaultOgImage: '/images/og-image.jpg',
  twitterHandle: '@radhakrishtempledallas',
  address: {
    streetAddress: '1450 North Watters Road',
    addressLocality: 'Allen',
    addressRegion: 'TX',
    postalCode: '75013',
    addressCountry: 'US',
  },
  phone: '+12145442739',
  email: 'info@radhakrishnatemple.org',
  socialLinks: {
    facebook: 'https://www.facebook.com/rktemple',
    instagram: 'https://www.instagram.com/rktemple',
    twitter: 'https://twitter.com/rktemple',
    youtube: 'https://www.youtube.com/rktemple',
  },
};

// Helper functions
export function stripHtml(html: string): string {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '');
}

export function truncateText(text: string, maxLength: number = 160): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;

  // Find the last space before maxLength to avoid cutting words
  const lastSpaceIndex = text.substring(0, maxLength).lastIndexOf(' ');
  if (lastSpaceIndex > 0) {
    return text.substring(0, lastSpaceIndex) + '...';
  }

  return text.substring(0, maxLength) + '...';
}

// Types for SEO data
export interface PageSEOProps {
  title: string;
  description?: string;
  keywords?: string[];
  image?: string;
  canonical?: string;
  type?: 'website' | 'article'; // Fixed: removed 'event' as it's not supported in Next.js Metadata
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  noIndex?: boolean;
  structuredData?: Record<string, unknown>[];
}

export interface EventSEOProps extends PageSEOProps {
  startDate?: string;
  endDate?: string;
  location?: {
    name: string;
    address: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: string;
  };
  price?: string;
  currency?: string;
  performer?: string;
  organizer?: string;
  faqs?: Array<{
    question: string;
    answer: string;
  }>;
}

// Generate metadata for regular pages
export function createPageMetadata({
  title,
  description = siteConfig.description,
  keywords = [],
  image = siteConfig.defaultOgImage,
  canonical,
  type = 'website',
  publishedTime,
  modifiedTime,
  noIndex = false,
}: PageSEOProps): Metadata {
  const metaTitle = `${title} | ${siteConfig.name}`;
  const metaDescription = description;
  const metaUrl = canonical || siteConfig.url;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: keywords,
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: metaUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: image.startsWith('http') ? image : `${siteConfig.url}${image}`,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
      locale: 'en_US',
      type, // this will now only be 'website' or 'article'
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [image.startsWith('http') ? image : `${siteConfig.url}${image}`],
      creator: siteConfig.twitterHandle,
    },
    alternates: {
      canonical: metaUrl,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
  };
}

// Generate metadata for event pages
export function createEventMetadata({
  title,
  description,
  keywords,
  image,
  canonical,
  noIndex = false,
}: EventSEOProps): Metadata {
  // First get the basic metadata - using 'article' type instead of 'event'
  const baseMetadata = createPageMetadata({
    title,
    description,
    keywords,
    image,
    canonical,
    type: 'article', // Changed from 'event' to 'article' to match Next.js Metadata type constraints
    noIndex,
  });

  return baseMetadata;
}

// Types for structured data
interface StructuredDataObject {
  '@context': string;
  '@type': string;
  [key: string]: unknown;
}

// Generate Event Schema.org JSON-LD
export function generateEventSchema({
  title,
  description,
  image,
  startDate,
  endDate,
  location,
  price,
  currency = 'USD',
  performer,
  organizer = siteConfig.name,
  canonical,
}: EventSEOProps): StructuredDataObject {
  const eventUrl = canonical || `${siteConfig.url}/${title.toLowerCase().replace(/\s+/g, '-')}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: title,
    description: description,
    image: image?.startsWith('http') ? image : `${siteConfig.url}${image}`,
    startDate: startDate,
    endDate: endDate || startDate,
    location: {
      '@type': 'Place',
      name: location?.name || 'Radha Krishna Temple of Dallas',
      address: {
        '@type': 'PostalAddress',
        streetAddress: location?.address || siteConfig.address.streetAddress,
        addressLocality: location?.city || siteConfig.address.addressLocality,
        addressRegion: location?.state || siteConfig.address.addressRegion,
        postalCode: location?.postalCode || siteConfig.address.postalCode,
        addressCountry: location?.country || siteConfig.address.addressCountry,
      },
    },
    ...(price && {
      offers: {
        '@type': 'Offer',
        price: price,
        priceCurrency: currency,
        availability: 'https://schema.org/InStock',
        url: eventUrl,
      },
    }),
    ...(performer && {
      performer: {
        '@type': 'Person',
        name: performer,
      },
    }),
    organizer: {
      '@type': 'Organization',
      name: organizer,
      url: siteConfig.url,
    },
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    url: eventUrl,
  };
}

// Generate FAQ Schema.org JSON-LD
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>): StructuredDataObject | null {
  if (!faqs || faqs.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

// Generate BreadcrumbList Schema.org JSON-LD
export function generateBreadcrumbSchema(items: Array<{ name: string; path: string }>): StructuredDataObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `${siteConfig.url}${item.path}`,
    })),
  };
}

// Generate Organization Schema.org JSON-LD
export function generateOrganizationSchema(): StructuredDataObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.phone,
      contactType: 'customer service',
    },
    sameAs: [
      siteConfig.socialLinks.facebook,
      siteConfig.socialLinks.instagram,
      siteConfig.socialLinks.twitter,
      siteConfig.socialLinks.youtube,
    ],
  };
}

// Generate Local Business Schema.org JSON-LD
export function generateLocalBusinessSchema(): StructuredDataObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'ReligiousOrganization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    image: `${siteConfig.url}/images/temple-exterior.jpg`,
    description: siteConfig.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 33.123456,
      longitude: -96.789012,
    },
    telephone: siteConfig.phone,
    email: siteConfig.email,
    sameAs: [
      siteConfig.socialLinks.facebook,
      siteConfig.socialLinks.instagram,
      siteConfig.socialLinks.twitter,
      siteConfig.socialLinks.youtube,
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '21:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '08:00',
        closes: '22:00',
      },
    ],
  };
}

// Special config for different page types
export const SPECIAL_PAGES = {
  HOME: {
    title: 'Home',
    description: siteConfig.description,
    keywords: ['temple dallas', 'radha krishna temple', 'spiritual events', 'hindu temple allen'],
    image: '/images/temple-home.jpg',
    canonical: '/',
  },
  PREM_YOGA: {
    title: 'Prem Yoga Classes & Training',
    description:
      'Join our yoga classes for all levels. Experience traditional yoga practices in a welcoming spiritual environment.',
    keywords: ['yoga classes dallas', 'spiritual yoga', 'prem yoga', 'traditional yoga', 'yoga training'],
    image: '/images/prem-yoga.jpg',
    canonical: '/prem-yoga',
  },
  DALLAS_YOGA_FEST: {
    title: 'Dallas Yoga Fest 2025',
    description:
      'Annual Dallas Yoga Fest bringing together yoga enthusiasts, teachers, and spiritual seekers for workshops, classes, and community.',
    keywords: ['dallas yoga fest', 'yoga festival', 'yoga workshops', 'yoga community', 'spiritual events dallas'],
    image: '/images/dallas-yoga-fest.jpg',
    canonical: '/dallas-yoga-fest',
    // Event specific fields
    startDate: '2025-06-15T09:00',
    endDate: '2025-06-15T18:00',
    performer: 'Swami Mukundananda',
    price: '25',
  },
  LTP: {
    title: 'LTP 2025 - Leaders Training Program',
    description:
      'Join our Leaders Training Program (LTP) 2025. Develop spiritual leadership skills in a supportive community.',
    keywords: [
      'spiritual leadership',
      'leadership training',
      'LTP 2025',
      'community leadership',
      'spiritual development',
    ],
    image: '/images/ltp-2025.jpg',
    canonical: '/ltp-2025',
    // Event specific fields
    startDate: '2025-05-20T09:00',
    endDate: '2025-05-25T17:00',
  },
};

// Interface for Strapi data
interface StrapiEventData {
  EventTitle: string;
  EventDescription?: string;
  SeoContent?: {
    PageTitle?: string;
    MetaDescription?: string;
  };
  ImageURL?: string;
  BannerURL?: string;
  StartTime?: string;
  EndTime?: string;
  Venue?: {
    name?: string;
    address?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    country?: {
      shortName?: string;
    };
  };
  Price?: string;
  Presenter?: string;
  FAQ?: Array<{
    Question: string;
    Answer: string;
  }>;
  [key: string]: unknown;
}

// Process meta data from Strapi format to our format
export function processStrapiMetaData(data: StrapiEventData): EventSEOProps {
  if (!data) return SPECIAL_PAGES.HOME;

  // Get meta description with proper HTML stripping and length limiting
  let description = '';
  if (data.SeoContent?.MetaDescription) {
    description = data.SeoContent.MetaDescription;
  } else if (data.EventDescription) {
    description = truncateText(stripHtml(data.EventDescription), 160);
  } else {
    description = `Join us for ${data.EventTitle} at Radha Krishna Temple. Experience spiritual growth through collective prayers and activities.`;
  }

  // Get SEO title
  const title = data.SeoContent?.PageTitle || data.EventTitle;

  // Generate keywords
  const keywords = [];
  const mainTitle = title.split(' - ')[0]; // Get the main title part
  keywords.push(
    `${mainTitle} 2025`,
    `${mainTitle} temple events`,
    `${mainTitle} events in ${data.Venue?.city || 'Dallas'}`,
    `${mainTitle} celebrations at Radha Krishna Temple`,
  );

  // Get image URL for Open Graph
  const image = data.ImageURL || data.BannerURL || siteConfig.defaultOgImage;

  // Process FAQs if present
  const faqs =
    data.FAQ && data.FAQ.length > 0
      ? data.FAQ.map((faq) => ({
          question: faq.Question,
          answer: faq.Answer,
        }))
      : [];

  // Return formatted event SEO props
  return {
    title,
    description,
    keywords,
    image,
    startDate: data.StartTime,
    endDate: data.EndTime,
    location: {
      name: data.Venue?.name || 'Radha Krishna Temple of Dallas',
      address: data.Venue?.address || siteConfig.address.streetAddress,
      city: data.Venue?.city || siteConfig.address.addressLocality,
      state: data.Venue?.state || siteConfig.address.addressRegion,
      postalCode: data.Venue?.postalCode || siteConfig.address.postalCode,
      country: data.Venue?.country?.shortName || siteConfig.address.addressCountry,
    },
    price: data.Price,
    performer: data.Presenter || 'Swami Mukundananda',
    faqs: faqs,
  };
}

// Convert Strapi data format to FAQs for schema
export function processStrapiSchemaFAQs(data: StrapiEventData): Array<{ question: string; answer: string }> | null {
  if (!data || !data.FAQ || data.FAQ.length === 0) {
    return null;
  }

  return data.FAQ.map((faq) => ({
    question: faq.Question,
    answer: faq.Answer,
  }));
}
