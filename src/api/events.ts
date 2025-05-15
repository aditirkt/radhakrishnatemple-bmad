import qs from 'qs';

import { api } from '@/pages-ui/donation-page/sevas-donations/api/axios';

import { EventData } from '@/types/event';

import { SevaOpportunitiesPaymentHistory } from '@/utils/helpers';

// Define enhanced event data type that includes both livestream schedule and sponsorship data
export interface EnhancedEventData extends EventData {
  liveStreamSchedule?: any[];
  sponsorshipData?: {
    sevas: any[];
    paymentHistory: SevaOpportunitiesPaymentHistory[];
    title: string;
    desc: string;
  };
  // Add index signature to allow for additional properties
  [key: string]: unknown;
}

/**
 * Fetch complete event data with a single API call
 * This includes schedule and sponsorship information
 */
export async function getEnhancedEventBySlug(slug: string): Promise<EnhancedEventData | null> {
  if (!slug) {
    console.error('No event slug provided');
    return null;
  }

  // Create a comprehensive query to get all needed data in one request
  const query = {
    filters: {
      EventURLSlug: {
        $eq: slug,
      },
    },
    fields: ['*'],
    populate: {
      LiveStreams: {
        populate: {
          EventSevas: {
            populate: {
              SponsorsList: '*',
            },
          },
          Schedule: {
            populate: '*',
          },
          SponsorsInfo: {
            populate: '*',
          },
          Title: '*',
          Description: '*',
        },
      },
      Content: {
        populate: {
          SelectedTabContent: {
            populate: ['Image'],
          },
        },
      },
      Venue: {
        populate: '*',
      },
      FAQ: {
        populate: '*',
      },
      LTProgramSchedule: {
        populate: {
          SubEventsSchedules: {
            populate: {
              SubEvents: '*',
            },
          },
        },
      },
    },
  };

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/appevents?${qs.stringify(query, { encodeValuesOnly: true })}`,
    );

    const { data } = await response.json();
    const eventAttributes = data?.[0]?.attributes;

    if (!eventAttributes) {
      console.error('No event found with slug:', slug);
      return null;
    }

    // Extract livestream schedule data
    const liveStream = eventAttributes?.LiveStreams?.data?.attributes;
    const liveStreamSchedule = liveStream?.Schedule || [];

    // Extract sponsorship data
    const sevas = liveStream?.EventSevas || [];
    let paymentHistory: SevaOpportunitiesPaymentHistory[] = [];

    // Fetch payment history if there are sevas
    if (sevas.length > 0) {
      try {
        const response = await api.post<SevaOpportunitiesPaymentHistory[]>('/seva-opportunities/payment-history', {
          sevaIds: sevas.map(({ id }: { id: number }) => id),
        });
        paymentHistory = response.data;
      } catch (error) {
        console.error('Error fetching payment history:', error);
        paymentHistory = [];
      }
    }

    // Build the enhanced event data object
    const enhancedData: EnhancedEventData = {
      ...eventAttributes,
      liveStreamSchedule,
      sponsorshipData: {
        sevas,
        paymentHistory,
        title: liveStream?.Title || '',
        desc: liveStream?.Description || '',
      },
    };

    return enhancedData;
  } catch (error) {
    console.error('Error fetching enhanced event data:', error);
    return null;
  }
}

/**
 * Original event fetching function - kept for backward compatibility
 */
export async function getEventBySlug(slug: string): Promise<EventData | null> {
  if (!slug) {
    return null;
  }

  const query = {
    filters: {
      EventURLSlug: {
        $eq: slug,
      },
    },
    populate: {
      Content: {
        populate: {
          SelectedTabContent: {
            populate: ['Image'],
          },
        },
      },
      Venue: {
        populate: '*',
      },
      FAQ: {
        populate: '*',
      },
      LTProgramSchedule: {
        populate: {
          SubEventsSchedules: {
            populate: {
              SubEvents: '*',
            },
          },
        },
      },
    },
  };

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_STRAPI_URL}/appevents?${qs.stringify(query, { encodeValuesOnly: true })}`,
    );
    const { data } = await response.json();

    if (data && data.length > 0) {
      return data[0].attributes as EventData;
    }
    return null;
  } catch (error) {
    console.error('Error fetching event data:', error);
    return null;
  }
}
