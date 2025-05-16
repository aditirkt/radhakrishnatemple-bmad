'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

import qs from 'qs';

import { EventData, LiveStreamScheduleItem } from '@/types/event';
// Import the Seva type from the actual file it's defined in
import { Seva } from '@/pages-ui/donation-page/sevas-donations/types';

// Define types for data from the API
interface LiveStreamData {
  Schedule?: LiveStreamScheduleItem[];
  Title?: string;
  Description?: string;
  EventSevas?: Seva[];
  SponsorsInfo?: Record<string, unknown> | null;
  [key: string]: unknown;
}

// Define the shape of our context
interface EventContextProps {
  eventData: EventData | null;
  liveStreamSchedule: LiveStreamScheduleItem[] | null;
  isLoading: boolean;
  error: string | null;
}

// Create the context with default values
const EventContext = createContext<EventContextProps>({
  eventData: null,
  liveStreamSchedule: null,
  isLoading: true,
  error: null,
});

// Create a provider component
export const EventDataProvider = ({
  children,
  initialEventData,
  eventSlug,
}: {
  children: ReactNode;
  initialEventData: EventData;
  eventSlug: string;
}) => {
  const [eventData, setEventData] = useState<EventData>(initialEventData);
  const [liveStreamSchedule, setLiveStreamSchedule] = useState<LiveStreamScheduleItem[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(!initialEventData.liveStreamSchedule);
  const [error, setError] = useState<string | null>(null);

  // Fetch the liveStreamSchedule data only once at the provider level
  useEffect(() => {
    // If we already have the data from props, no need to fetch
    if (initialEventData.liveStreamSchedule) {
      setLiveStreamSchedule(initialEventData.liveStreamSchedule);
      setIsLoading(false);
      return;
    }

    const fetchLiveStreamData = async () => {
      try {
        // Create the query object based on EventURLSlug
        const query = {
          filters: {
            EventURLSlug: {
              $eq: eventSlug || '',
            },
          },
          fields: ['uuid', 'LiveStreams'],
          populate: {
            LiveStreams: {
              populate: {
                Schedule: {
                  populate: '*',
                },
                EventSevas: {
                  populate: {
                    SponsorsList: '*',
                  },
                },
                SponsorsInfo: {
                  populate: '*',
                },
              },
            },
          },
        };

        // Make the API request
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_STRAPI_URL}/api/appevents?${qs.stringify(query, { encodeValuesOnly: true })}`,
        );

        if (!response.ok) {
          throw new Error(`API request failed with status: ${response.status}`);
        }

        const responseData = await response.json();
        const liveStream = responseData.data?.[0]?.attributes?.LiveStreams?.data?.attributes as
          | LiveStreamData
          | undefined;

        // Update the event data with the liveStream data
        if (liveStream) {
          // Extract the schedule
          const schedule = liveStream.Schedule || [];
          setLiveStreamSchedule(schedule);

          // Update the eventData with additional information from liveStream
          setEventData((prevData) => ({
            ...prevData,
            liveStreamSchedule: schedule,
            // Add any other liveStream properties you need
            LiveStreamTitle: liveStream.Title || '',
            LiveStreamDescription: liveStream.Description || '',
            EventSevas: liveStream.EventSevas || [],
            SponsorsInfo: liveStream.SponsorsInfo || null,
          }));
        }
      } catch (error) {
        console.error('Error fetching livestream data:', error);
        setError(error instanceof Error ? error.message : 'Unknown error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    // Only fetch if we have an EventURLSlug and don't already have the data
    if (eventSlug && !initialEventData.liveStreamSchedule) {
      void fetchLiveStreamData();
    } else {
      setIsLoading(false);
    }
  }, [eventSlug, initialEventData.liveStreamSchedule]);

  // Provide the state to all children
  return (
    <EventContext.Provider value={{ eventData, liveStreamSchedule, isLoading, error }}>
      {children}
    </EventContext.Provider>
  );
};

// Create a custom hook for consuming the context
export const useEventData = () => useContext(EventContext);

export default EventContext;
