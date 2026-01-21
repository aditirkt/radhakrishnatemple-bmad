'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';

import { isWeeklyPuja } from '@/utils/event-utils';

import { WeeklyPujaTag } from '@/components/WeeklyPujaTag';

// Define types for the API response
interface EventVenue {
  city: string;
  address: string;
  country: {
    name: string;
    shortName: string;
  };
  latitude: number;
  longitude: number;
}

interface EventAttributes {
  HomepageImage: string | null;
  WebsiteURL: string;
  RktdWebsiteURL: string | null;
  ImageURL: string | null;
  BannerURL: string | null;
  EventTitle: string;
  EventSubtitle: string;
  EventDescription: string;
  StartTime: string;
  EndTime: string | null;
  EventLocation: string;
  EventType: string[];
  EventPlatform: string[];
  PricingType: string;
  IsRegistration: boolean;
  IsEvent: boolean;
  EventURLSlug: string | null;
  Venue: EventVenue;
}

interface Event {
  id: number;
  attributes: EventAttributes;
}

export const UpcomingEvents = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUpcomingEvents = async () => {
      try {
        const currentDate = new Date().toISOString();

        // Start with the base URL
        const apiUrl = 'https://prod-strapi.jkyog.org/api/appevents';

        // Add query parameters using standard format
        const queryParams = new URLSearchParams({
          populate: '*', // Populate all relations if needed
          sort: 'StartTime:asc',
        });

        // Add platform filter
        queryParams.append('filters[EventPlatform][$containsi]', 'RKT');

        // Add date filter for events with StartTime in the future or past but EndTime in the future
        // Note: We'll need to filter events with null EndTime in the client side
        queryParams.append('filters[$or][0][StartTime][$gte]', currentDate);
        queryParams.append('filters[$or][1][EndTime][$gte]', currentDate);
        // We'll also include events with null EndTime and handle them client-side

        const fullUrl = `${apiUrl}?${queryParams.toString()}`;
        console.log('Fetching from:', fullUrl);

        const response = await fetch(fullUrl);

        if (!response.ok) {
          throw new Error(`Failed to fetch upcoming events: ${response.status}`);
        }

        const responseData = await response.json();
        console.log('API response structure:', responseData);

        // Handle different possible response structures
        let eventsData: Event[] = [];

        if (Array.isArray(responseData)) {
          // If response is directly an array of events
          eventsData = responseData;
        } else if (responseData.data && Array.isArray(responseData.data)) {
          // If response has a data property containing array of events (Strapi v4 format)
          eventsData = responseData.data;
        } else {
          console.error('Unexpected API response structure:', responseData);
          throw new Error('Invalid API response structure');
        }

        // Additional client-side filtering to ensure we include:
        // 1. Events with StartTime in the future
        // 2. Events with EndTime in the future
        // 3. Events with null EndTime and StartTime not too far in the past (within last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const filteredEvents = eventsData.filter((event) => {
          // Must have RKT in platform
          const hasRKTPlatform =
            event.attributes?.EventPlatform &&
            Array.isArray(event.attributes.EventPlatform) &&
            event.attributes.EventPlatform.includes('RKT');

          if (!hasRKTPlatform) return false;

          // Exclude events with slug 'puja-services'
          if (event.attributes.EventURLSlug === 'puja-services') return false;

          const startTime = event.attributes.StartTime ? new Date(event.attributes.StartTime) : null;
          const endTime = event.attributes.EndTime ? new Date(event.attributes.EndTime) : null;
          const now = new Date();

          // Case 1: Has end time and it's in the future
          if (endTime && endTime > now) return true;

          // Case 2: No end time (ongoing event) but has a start time
          if (!endTime && startTime) {
            // Include if start time is in the future or within the last 30 days
            return startTime > thirtyDaysAgo;
          }

          // Case 3: Future start time
          if (startTime && startTime > now) return true;

          return false;
        });

        // Sort by StartTime
        const sortedEvents = filteredEvents.sort(
          (a, b) => new Date(a.attributes.StartTime).getTime() - new Date(b.attributes.StartTime).getTime(),
        );

        setEvents(sortedEvents);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching events:', err);
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
        setLoading(false);
      }
    };

    // Fix for @typescript-eslint/no-floating-promises - add void to explicitly mark as ignored
    void fetchUpcomingEvents();
  }, []);

  // Function to format just the date part
  const formatDateForDisplay = (startTime: string, endTime: string | null): string => {
    const startDate = new Date(startTime);
    const dateOptions: Intl.DateTimeFormatOptions = {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    };

    // Format the start date
    const formattedStartDate = startDate.toLocaleDateString('en-US', dateOptions);

    if (!endTime) {
      return formattedStartDate;
    }

    const endDate = new Date(endTime);
    const formattedEndDate = endDate.toLocaleDateString('en-US', dateOptions);

    if (
      startDate.getMonth() === endDate.getMonth() &&
      startDate.getFullYear() === endDate.getFullYear() &&
      startDate.getDate() === endDate.getDate()
    ) {
      // Same day events
      return formattedStartDate;
    } else if (startDate.getMonth() === endDate.getMonth() && startDate.getFullYear() === endDate.getFullYear()) {
      // Same month, different days
      return `${formattedStartDate.split(',')[0]} - ${endDate.getDate()}, ${endDate.getFullYear()}`;
    } else {
      // Different months
      return `${formattedStartDate} - ${formattedEndDate}`;
    }
  };

  // Function to format just the time part
  const formatTimeForDisplay = (startTime: string, endTime: string | null): string => {
    const startDate = new Date(startTime);
    const timeOptions: Intl.DateTimeFormatOptions = {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    };

    // Format the start time
    const formattedStartTime = startDate.toLocaleTimeString('en-US', timeOptions);

    if (!endTime) {
      return formattedStartTime;
    }

    const endDate = new Date(endTime);
    const formattedEndTime = endDate.toLocaleTimeString('en-US', timeOptions);

    if (
      startDate.getMonth() === endDate.getMonth() &&
      startDate.getFullYear() === endDate.getFullYear() &&
      startDate.getDate() === endDate.getDate()
    ) {
      // Same day events
      return `${formattedStartTime} - ${formattedEndTime}`;
    } else {
      // Multi-day events
      return `${formattedStartTime} (start) - ${formattedEndTime} (end)`;
    }
  };

  // Function to determine if venue address is available
  const hasValidAddress = (venue?: EventVenue): boolean => {
    return !!(venue && venue.address && venue.address.trim() !== '');
  };

  return (
    <section id="Upcoming_Events" className="bg-white py-12 md:py-14 lg:py-10 relative text-[#2c2c2]">
      <h2
        data-aos="fade-up"
        className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-center mb-10"
      >
        Upcoming <span className="text-primary md:text-primary underline italic">Events</span>
      </h2>

      <div className="max-w-7xl mx-auto px-4">
        {loading ? (
          <div className="flex flex-1 items-center justify-center animate-fadeIn">
            <div className="flex flex-col items-center">
              {/* Dotted spinner */}
              <div className="w-16 h-16 border-4 border-dotted border-primary border-t-transparent rounded-full animate-spin mb-4"></div>

              <p className="text-primaryDark">Please wait while we gather the latest information...</p>
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-500">Error loading events: {error}</div>
        ) : events.length > 0 ? (
          events.map((event, index) => (
            <div
              key={event.id}
              data-aos="fade-up"
              data-aos-delay={(index + 1) * 100}
              className="flex flex-col md:flex-row items-center justify-between mb-12 pb-12 border-b border-gold"
            >
              {/* Content Section */}
              <div className="md:w-3/5 pr-0 md:pr-8">
                {/* Event Title */}
                <h3 className="text-3xl font-bold text-[#2c2c2c] mb-5 relative pl-4 border-l-4 border-primary">
                  <span className="block transform transition-all duration-300 hover:translate-x-1">
                    {event.attributes.EventTitle}
                  </span>
                  {event.attributes.EventSubtitle && (
                    <span className="block text-lg font-normal font-sans text-gray-600 mt-1 italic">
                      {event.attributes.EventSubtitle}
                    </span>
                  )}
                </h3>

                {/* Date Display */}
                <div className="flex items-start mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-primary mr-2 mt-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <div>
                    <p className="text-xl text-primary font-medium">
                      {formatDateForDisplay(event.attributes.StartTime, event.attributes.EndTime)}
                    </p>
                    <p className="text-sm text-primaryDark italic font-medium mt-1">
                      {formatTimeForDisplay(event.attributes.StartTime, event.attributes.EndTime)}
                    </p>
                  </div>
                </div>

                {/* Location Display */}
                <div className="mb-6">
                  <div className="flex items-start mb-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-primary mr-2 mt-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <div>
                      <p className="font-medium">
                        {event.attributes.EventLocation === 'Both'
                          ? 'In-person & Online'
                          : event.attributes.EventLocation}
                      </p>

                      {/* Address (if applicable) */}
                      {event.attributes.EventLocation !== 'Online' && hasValidAddress(event.attributes.Venue) && (
                        <p className="text-gray-600 mt-1 pl-1 border-l-2 border-gold">
                          {event.attributes.Venue.address}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Registration Button */}
                <div className="mt-4">
                  {event.attributes.IsEvent && event.attributes.IsRegistration ? (
                    event.attributes.RktdWebsiteURL || event.attributes.WebsiteURL || event.attributes.EventURLSlug ? (
                      <Link
                        href={
                          event.attributes.RktdWebsiteURL ||
                          event.attributes.WebsiteURL ||
                          `/${event.attributes.EventURLSlug || event.id}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-primary text-white py-2 px-6 rounded-md hover:bg-[#2c2c2] transition-colors duration-300 font-medium"
                      >
                        Learn More →
                      </Link>
                    ) : (
                      <span className="inline-block bg-gray-200 text-gray-700 py-2 px-6 rounded-md font-medium cursor-default">
                        Registration Opens Soon
                      </span>
                    )
                  ) : (
                    <span className="inline-block bg-gray-200 text-gray-700 py-2 px-6 rounded-md font-medium cursor-default">
                      Registration Opens Soon
                    </span>
                  )}
                </div>
              </div>

              {/* Image Section */}

              {/* Image Section using standard HTML img tag */}
              <div className="w-full md:w-2/5 mt-6 md:mt-0">
                <div className="w-full overflow-hidden rounded-lg md:rounded-[50px] shadow-md bg-gray-100">
                  {/* Using fixed height for mobile and preserving aspect ratio */}
                  <div className="relative w-full h-64 md:h-auto" style={{ paddingBottom: '75%' }}>
                    {/* Standard img tag instead of Next.js Image */}
                    <img
                      src={
                        event.attributes.HomepageImage ||
                        event.attributes.BannerURL ||
                        event.attributes.ImageURL ||
                        '/images/event-placeholder.jpg'
                      }
                      alt={event.attributes.EventTitle}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                    {/* Weekly Puja Tag - Overlapping on image */}
                    {isWeeklyPuja(event.attributes.StartTime, event.attributes.EndTime) &&
                      event.attributes.EventURLSlug !== 'yoga-teacher-training' && (
                        <div className="absolute top-4 right-4 z-10">
                          <WeeklyPujaTag />
                        </div>
                      )}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-12">No upcoming RKT events found.</div>
        )}
      </div>
    </section>
  );
};
