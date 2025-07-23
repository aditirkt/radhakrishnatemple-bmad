//api/events.ts

import { EventData } from '../types/event';

import { logEnvironmentInfo } from './debug';

// Define a generic type for API responses
interface ApiResponse<T> {
  data: T[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

// Define interfaces for the API data structure
interface EventAttributes {
  EventTitle: string;
  EventURLSlug?: string;
  EventDescription?: string;
  EventSubtitle?: string;
  StartTime?: string;
  EndTime?: string;
  Venue?: VenueData | null;
  uuid?: string;
  IsRegistration?: boolean;
  BannerURL?: string;
  WhatsAppGroupUrl?: string | null;
  ContactEmail?: string;
  ContactPhoneNumber?: string;
  Content?: unknown[];
  [key: string]: unknown;
}

interface VenueData {
  city?: string;
  address?: string;
  country?: {
    name?: string;
    shortName?: string;
  };
  latitude?: number;
  longitude?: number;
}

interface ApiEventItem {
  id: number;
  attributes: EventAttributes;
}

interface ApiEventResponse extends ApiResponse<ApiEventItem> {}

// Define response for tryFetchFromEndpoint
interface FetchResponse<T = unknown> {
  success: boolean;
  data?: T;
  status?: number;
  error?: string;
  responseText?: string;
}

// Define interface for Next.js config options
interface NextFetchOptions {
  revalidate: number;
}

// Log environment details when this module loads
logEnvironmentInfo();

// Determine base API URLs
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.jkyog.org/api';
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'https://prod-strapi.jkyog.org';
console.log(`Using API URL: ${API_URL}`);
console.log(`Using STRAPI URL: ${STRAPI_URL}`);

/**
 * Normalize slug to ensure consistent format
 */
export const normalizeSlug = (slug: string): string => {
  if (!slug) return '';
  return slug
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-');
};

/**
 * Try to fetch data from an endpoint with comprehensive error handling
 */
const tryFetchFromEndpoint = async <T>(url: string, options: RequestInit = {}): Promise<FetchResponse<T>> => {
  console.log(`Trying to fetch from: ${url.substring(0, 100)}...`);

  try {
    // Set up request with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15 second timeout

    const mergedOptions = {
      ...options,
      signal: controller.signal,
    };

    const response = await fetch(url, mergedOptions);
    clearTimeout(timeoutId);

    console.log(`Response status: ${response.status} ${response.statusText}`);

    if (!response.ok) {
      console.error(`Request failed with status ${response.status}`);
      return {
        success: false,
        status: response.status,
        error: response.statusText,
      };
    }

    const responseText = await response.text();

    try {
      const data = JSON.parse(responseText) as T;
      return { success: true, data };
    } catch (jsonError) {
      console.error('Error parsing JSON response:', jsonError);
      console.log('Response text preview:', responseText.substring(0, 200));
      return {
        success: false,
        error: 'JSON parse error',
        responseText: responseText.substring(0, 500),
      };
    }
  } catch (error) {
    console.error('Network error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
};

/**
 * Fetch event data by slug with comprehensive populate parameters
 * This function will try multiple endpoints if needed
 */
export const getEventBySlug = async (slug: string): Promise<EventData | null> => {
  // Guard against empty slug
  if (!slug) {
    console.error('getEventBySlug called with empty slug');
    return null;
  }

  const normalizedSlug = normalizeSlug(slug);
  console.log(`Fetching event data for normalized slug: ${normalizedSlug}`);

  // Define the endpoints to try in order
  const endpoints = [
    // First try the primary API URL
    {
      name: 'Primary API',
      baseUrl: API_URL,
      path: `/appevents?filters[EventURLSlug][$eq]=${normalizedSlug}`,
      populates: true,
    },
    // Then try the STRAPI URL
    {
      name: 'STRAPI API',
      baseUrl: STRAPI_URL,
      path: `/api/appevents?filters[EventURLSlug][$eq]=${normalizedSlug}`,
      populates: true,
    },
    // Then try with alternative format
    {
      name: 'Alternative API',
      baseUrl: API_URL,
      path: `/appevents?filters[EventURLSlug]=${normalizedSlug}&populate=*`,
      populates: false,
    },
    // Finally try STRAPI with alternative format
    {
      name: 'Alternative STRAPI',
      baseUrl: STRAPI_URL,
      path: `/api/appevents?filters[EventURLSlug]=${normalizedSlug}&populate=*`,
      populates: false,
    },
  ];

  // Add populate parameters if needed
  const getPopulateParams = () =>
    `&populate[Content][populate][CarouselContent][populate]=*` +
    `&populate[Content][populate][SelectedTabContent][populate]=*` +
    `&populate[Content][populate][Images][populate]=*` +
    `&populate[Content][populate][Video][populate]=*` +
    `&populate[RelatedEvents][populate]=*` +
    `&populate[LiveStreams][populate]=*` +
    `&populate[LTProgramSchedule][populate][SubEventsSchedules][populate]=*` +
    `&populate[LTProgramHighlights][populate]=*` +
    `&populate[LTProgramStats][populate]=*` +
    `&populate[PostLTProgramSupport][populate][Video][populate]=*` +
    `&populate[FAQ][populate]=*` +
    `&populate[PastEventGlimpses][populate][Videos][populate][Video][populate]=*` +
    `&populate[PastEventGlimpses][populate][Images][populate]=*` +
    `&populate[SeoContent][populate]=*` +
    `&populate[Testimonials][populate]=*` +
    `&populate[Lyrics][populate]=*` +
    `&populate[BannerVideo][populate]=*` +
    `&populate[Venue][populate]=*`;

  // Common request options
  const requestOptions: RequestInit = {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Debug-Info': `slug=${normalizedSlug}`,
      'X-Debug-Env': process.env.NODE_ENV || 'unknown',
    },
    cache: 'no-store' as RequestCache,
    // Type casting for next.js config
    next: { revalidate: 60 } as NextFetchOptions,
  };

  // Try each endpoint in sequence
  for (const endpoint of endpoints) {
    const fullUrl = `${endpoint.baseUrl}${endpoint.path}${endpoint.populates ? getPopulateParams() : ''}`;
    console.log(`Trying ${endpoint.name} endpoint: ${fullUrl.substring(0, 100)}...`);

    const result = await tryFetchFromEndpoint<ApiEventResponse>(fullUrl, requestOptions);

    if (
      result.success &&
      result.data &&
      result.data.data &&
      Array.isArray(result.data.data) &&
      result.data.data.length > 0
    ) {
      console.log(`Success with ${endpoint.name} endpoint`);
      const eventData = result.data.data[0].attributes;

      // Process venue data
      const venueData: VenueData | undefined =
        eventData.Venue && typeof eventData.Venue === 'object'
          ? {
              city: eventData.Venue.city || '',
              address: eventData.Venue.address || '',
              country: {
                name: eventData.Venue.country?.name || '',
                shortName: eventData.Venue.country?.shortName || '',
              },
              latitude: parseFloat(String(eventData.Venue.latitude)) || 0,
              longitude: parseFloat(String(eventData.Venue.longitude)) || 0,
            }
          : undefined;

      return {
        id: 0, // Fallback ID since we don't have the actual ID
        attributes: {
          ...eventData,
          Venue: venueData,
        },
      } as unknown as EventData;
    } else {
      console.log(`Failed with ${endpoint.name} endpoint: ${result.error || 'No data found'}`);
    }
  }

  // All endpoints failed, try fallback
  return getFallbackEvent(normalizedSlug);
};

/**
 * Provide fallback event data for known events when API calls fail
 */
const getFallbackEvent = (slug: string): EventData | null => {
  console.log(`Using fallback data for slug: ${slug}`);

  // Basic fallback data for chaitra-navratri
  if (slug === 'chaitra-navratri') {
    return {
      id: 0,
      attributes: {
        EventTitle: 'Chaitra Navratri',
        EventDescription: 'Chaitra Navratri celebration event',
        EventSubtitle: 'Celebrating the divine',
        StartTime: '2023-04-22T10:00:00.000Z',
        EndTime: '2023-04-30T18:00:00.000Z',
        Venue: {
          city: 'Delhi',
          address: 'JKYog Center',
          country: {
            name: 'India',
            shortName: 'IN',
          },
          latitude: 28.6139,
          longitude: 77.209,
        },
        uuid: 'fallback-chaitra-navratri',
        IsRegistration: false,
        BannerURL: '',
        WhatsAppGroupUrl: null,
        ContactEmail: 'info@jkyog.org',
        ContactPhoneNumber: '',
        Content: [],
      },
    } as unknown as EventData;
  }

  // Add more fallback events as needed

  // Return null if no matching fallback
  return null;
};

/**
 * Get all available events with comprehensive populate parameters
 */
export const getAllEvents = async (): Promise<EventData[]> => {
  // Define endpoints to try
  const endpoints = [`${API_URL}/appevents`, `${STRAPI_URL}/api/appevents`];

  const populateParams =
    `?populate[Content][populate][CarouselContent][populate]=*` +
    `&populate[Content][populate][SelectedTabContent][populate]=*` +
    `&populate[Content][populate][Images][populate]=*` +
    `&populate[Content][populate][Video][populate]=*` +
    `&populate[RelatedEvents][populate]=*` +
    `&populate[LiveStreams][populate]=*` +
    `&populate[LTProgramSchedule][populate][SubEventsSchedules][populate]=*` +
    `&populate[LTProgramHighlights][populate]=*` +
    `&populate[LTProgramStats][populate]=*` +
    `&populate[PostLTProgramSupport][populate][Video][populate]=*` +
    `&populate[FAQ][populate]=*` +
    `&populate[PastEventGlimpses][populate][Videos][populate][Video][populate]=*` +
    `&populate[PastEventGlimpses][populate][Images][populate]=*` +
    `&populate[SeoContent][populate]=*` +
    `&populate[Testimonials][populate]=*` +
    `&populate[Lyrics][populate]=*` +
    `&populate[BannerVideo][populate]=*` +
    `&populate[Venue][populate]=*`;

  const requestOptions: RequestInit = {
    cache: 'no-store' as RequestCache,
    next: { revalidate: 60 } as NextFetchOptions,
  };

  // Try each endpoint
  for (const baseUrl of endpoints) {
    const url = baseUrl + populateParams;
    console.log(`Fetching all events from: ${url.substring(0, 100)}...`);

    const result = await tryFetchFromEndpoint<ApiEventResponse>(url, requestOptions);

    if (
      result.success &&
      result.data &&
      result.data.data &&
      Array.isArray(result.data.data) &&
      result.data.data.length > 0
    ) {
      console.log(`Found ${result.data.data.length} events`);

      return result.data.data.map((item: ApiEventItem) => {
        const eventData = item.attributes;

        return {
          id: item.id || 0,
          attributes: {
            ...eventData,
            Venue: eventData.Venue
              ? {
                  city: eventData.Venue.city || '',
                  address: eventData.Venue.address || '',
                  country: {
                    name: eventData.Venue.country?.name || '',
                    shortName: eventData.Venue.country?.shortName || '',
                  },
                  latitude: parseFloat(String(eventData.Venue.latitude)) || 0,
                  longitude: parseFloat(String(eventData.Venue.longitude)) || 0,
                }
              : undefined,
          },
        } as unknown as EventData;
      });
    }
  }

  console.log('All endpoints failed, returning empty array');
  return [];
};

/**
 * Interface for the basic event slug data
 */
interface SlugItem {
  attributes: {
    EventURLSlug?: string;
    EventTitle?: string;
  };
}

interface SlugResponse extends ApiResponse<SlugItem> {}

/**
 * Get list of event slugs for static generation with better error handling and fallback mechanism
 */
export const getEventSlugs = async (): Promise<string[]> => {
  // Define endpoints to try
  const endpoints = [
    `${API_URL}/appevents?fields[0]=EventURLSlug&fields[1]=EventTitle`,
    `${STRAPI_URL}/api/appevents?fields[0]=EventURLSlug&fields[1]=EventTitle`,
  ];

  const requestOptions: RequestInit = {
    cache: 'no-store' as RequestCache,
    next: { revalidate: 60 } as NextFetchOptions,
  };

  // Try each endpoint
  for (const url of endpoints) {
    console.log(`Fetching event slugs from: ${url}`);

    const result = await tryFetchFromEndpoint<SlugResponse>(url, requestOptions);

    if (
      result.success &&
      result.data &&
      result.data.data &&
      Array.isArray(result.data.data) &&
      result.data.data.length > 0
    ) {
      // Extract and filter valid slugs with proper type handling
      const validSlugs: string[] = [];

      // Loop through each item and handle possible undefined slugs safely
      result.data.data.forEach((item: SlugItem) => {
        const slug = item.attributes.EventURLSlug;
        if (slug && typeof slug === 'string' && slug.length > 0) {
          validSlugs.push(normalizeSlug(slug));
        }
      });

      // If no valid slugs found, continue to next endpoint
      if (validSlugs.length === 0) {
        console.log('No valid slugs extracted, trying next endpoint');
        continue;
      }

      return validSlugs;
    }
  }

  // All endpoints failed, use fallback
  return getFallbackSlugs();
};

/**
 * Provide fallback slugs when API call fails
 * This can be extended in the future to fetch from a local cache or config file
 */
const getFallbackSlugs = (): string[] => {
  console.log('Using fallback slugs');

  // Try to get slugs from environment variables if available
  const envSlugs = process.env.NEXT_PUBLIC_FALLBACK_EVENT_SLUGS?.split(',').map((s) => s.trim());

  if (envSlugs && envSlugs.length > 0 && envSlugs[0] !== '') {
    console.log('Using environment-provided fallback slugs:', envSlugs);
    return envSlugs;
  }

  // Default hardcoded fallback slugs as last resort
  const defaultSlugs = ['chaitra-navratri', 'akshaya-tritiya'];
  console.log('Using hardcoded fallback slugs:', defaultSlugs);
  return defaultSlugs;
};
