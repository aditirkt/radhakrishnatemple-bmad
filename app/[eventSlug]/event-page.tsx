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
    // Use the full API URL with all the populate parameters
    const queryUrl = `${baseUrl}/appevents?filters[EventURLSlug][$eq]=${slug}&populate[Content][populate][CarouselContent][populate]=*&populate[Content][populate][SelectedTabContent][populate]=*&populate[Content][populate][Images][populate]=*&populate[Content][populate][Video][populate]=*&populate[RelatedEvents][populate]=*&populate[LiveStreams][populate]=*&populate[LTProgramSchedule][populate][SubEventsSchedules][populate]=*&populate[LTProgramHighlights][populate]=*&populate[LTProgramStats][populate]=*&populate[PostLTProgramSupport][populate][Video][populate]=*&populate[FAQ][populate]=*&populate[PastEventGlimpses][populate][Videos][populate][Video][populate]=*&populate[PastEventGlimpses][populate][Images][populate]=*&populate[SeoContent][populate]=*&populate[Testimonials][populate]=*&populate[Lyrics][populate]=*&populate[BannerVideo][populate]=*`;

    const response = await fetch(queryUrl);
    if (!response.ok) return null;

    const data = await response.json();
    return data?.data?.[0]?.attributes || null;
  } catch (err) {
    console.error('Error fetching event data:', err);
    return null;
  }
}

export default function EventPage({ eventSlug }: { eventSlug: string }) {
  const [eventData, setEventData] = useState<EventData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      const data = await getEventData(eventSlug);
      setEventData(data);
      setLoading(false);
    };

    if (eventSlug) fetchEvent();
  }, [eventSlug]);

  if (loading) return <LoadingPage />;

  if (!eventData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <h1 className="mb-4 text-2xl font-bold text-primary">Event Not Found</h1>
        <p className="mb-6 text-gray-600">We couldn&apos;t find any event with the slug: {eventSlug}</p>
        <Link href="/" className="rounded bg-primary px-4 py-2 text-white transition hover:bg-primary-dark">
          Return to Home
        </Link>
      </div>
    );
  }

  return <EventPageClient eventSlug={eventSlug} eventData={eventData} />;
}
