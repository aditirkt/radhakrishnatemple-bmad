//EventPage.tsx

'use client';

import { useEffect, useState } from 'react';

import Link from 'next/link';

import LoadingPage from '@/pages-ui/layout/LoadingPage';

import EventPageClient from '@/modules/events/components/EventPageClient';

import { EventData } from '@/types/event';

// Function to fetch event data
async function getEventData(slug: string): Promise<EventData | null> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'https://prod-strapi.jkyog.org/api';

    // Create a comprehensive query that includes all the data needed by child components
    // This eliminates the need for additional API calls in child components
    const query =
      `${baseUrl}/appevents?filters[EventURLSlug][$eq]=${slug}` +
      `&populate[Content][populate][CarouselContent][populate]=*` +
      `&populate[Content][populate][SelectedTabContent][populate]=*` +
      `&populate[Content][populate][Images][populate]=*` +
      `&populate[Content][populate][Video][populate]=*` +
      `&populate[RelatedEvents][populate]=*` +
      `&populate[LiveStreams][populate][Schedule][populate]=*` +
      `&populate[LiveStreams][populate][EventSevas][populate][SponsorsList]=*` +
      `&populate[LiveStreams][populate][SponsorsInfo][populate]=*` +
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

    const response = await fetch(query);

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    // Extract the event data from the response
    const eventData = data?.data?.[0]?.attributes as EventData;

    if (eventData) {
      // Add default TimeZone value if not provided by the API
      eventData.TimeZone = eventData.TimeZone || 'CST';

      // Extract LiveStream data for child components
      const liveStream = data?.data?.[0]?.attributes?.LiveStreams?.data?.attributes;

      if (liveStream) {
        // Add LiveStream Schedule to eventData to prevent duplicate API calls
        eventData.liveStreamSchedule = liveStream.Schedule || [];

        // Add other LiveStream data needed by child components
        eventData.LiveStreamTitle = liveStream.Title || '';
        eventData.LiveStreamDescription = liveStream.Description || '';
        eventData.EventSevas = liveStream.EventSevas || [];
        eventData.SponsorsInfo = liveStream.SponsorsInfo || null;
      }

      return eventData;
    }

    return null;
  } catch {
    return null;
  }
}

export default function EventPage({ eventSlug }: { eventSlug: string }) {
  const [eventData, setEventData] = useState<EventData | null>(null);
  const [loading, setLoading] = useState(true);
  const [youtubeUrl, setYoutubeUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      const data = await getEventData(eventSlug);
      setEventData(data);

      // Set YouTube URL for Sunday Satsang events
      if (eventSlug === 'sunday-satsang' || eventSlug === 'RKT-Weekly-Satsang') {
        // Try to get iframe URL from schedule data first
        let iframeUrl = 'https://www.youtube.com/embed/73Gl2MYDm8o?si=p1Mvr2ikWS7yjuNf'; // fallback

        if (data?.liveStreamSchedule) {
          // Find the most recent schedule item with a stream
          const scheduleWithStream = data.liveStreamSchedule
            .filter((item) => item.Stream && item.Stream.StreamIFrame)
            .sort((a, b) => new Date(b.Date).getTime() - new Date(a.Date).getTime())[0];

          if (scheduleWithStream?.Stream?.StreamIFrame) {
            // Extract src URL from iframe
            const iframeMatch = scheduleWithStream.Stream.StreamIFrame.match(/src="([^"]+)"/);
            if (iframeMatch && iframeMatch[1]) {
              iframeUrl = iframeMatch[1];
            }
          }
        }

        setYoutubeUrl(iframeUrl);
      }

      setLoading(false);
    };

    // Handle the Promise properly to fix the floating promise
    void (async () => {
      if (eventSlug) await fetchEvent();
    })();
  }, [eventSlug]);

  if (loading) return <LoadingPage />;

  if (!eventData) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
        <h1 className="text-2xl font-bold text-primary mb-4">Event Not Found</h1>
        <p className="text-gray-600 mb-6">We couldn&apos;t find any event with the slug: {eventSlug}</p>
        <Link href="/" className="rounded bg-primary text-white px-4 py-2 transition hover:bg-primary-dark">
          Return to Home
        </Link>
      </div>
    );
  }

  return <EventPageClient eventSlug={eventSlug} eventData={eventData} youtubeUrl={youtubeUrl} />;
}
