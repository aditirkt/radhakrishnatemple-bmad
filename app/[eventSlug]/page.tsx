'use client';

import React, { useState, useEffect } from 'react';

import Link from 'next/link';

import LoadingPage from '@/pages-ui/layout/LoadingPage';

import EventPageClient from '@/modules/events/components/EventPageClient';

import { EventData } from '@/types/event';

// Enhanced getEventData function with multiple API URL attempts
async function getEventData(slug: string): Promise<EventData | null> {
  console.log(`Starting getEventData for slug: ${slug}`);

  // Try with multiple API URLs with different formats
  const endpoints = [
    // Original URL from your environment variables
    `${
      process.env.NEXT_PUBLIC_API_URL || 'https://api.jkyog.org/api'
    }/appevents?filters[EventURLSlug][$eq]=${slug}&populate=*`,

    // Try with different URL structure
    `${
      process.env.NEXT_PUBLIC_STRAPI_URL || 'https://prod-strapi.jkyog.org/api'
    }/appevents?filters[EventURLSlug][$eq]=${slug}&populate=*`,

    // Try with simpler query structure
    `${
      process.env.NEXT_PUBLIC_API_URL || 'https://api.jkyog.org/api'
    }/appevents?filters[EventURLSlug]=${slug}&populate=*`,

    // Try with additional path segment
    `/api/appevents?filters[EventURLSlug][$eq]=${slug}&populate=*`,
  ];

  for (const endpoint of endpoints) {
    console.log(`Trying endpoint: ${endpoint}`);
    try {
      const response = await fetch(endpoint);
      console.log(`API response status: ${response.status} for ${endpoint}`);

      if (!response.ok) {
        console.log(`Endpoint ${endpoint} returned ${response.status}, trying next endpoint`);
        continue;
      }

      const data = await response.json();

      if (data && data.data && data.data.length > 0) {
        console.log(`Valid data found in API response from ${endpoint}`);
        return data.data[0].attributes as EventData;
      } else {
        console.log(`No valid data in API response from ${endpoint}`);
      }
    } catch (endpointError) {
      console.error(`Error with endpoint ${endpoint}:`, endpointError);
    }
  }

  console.log(`All API endpoints failed, no data found for ${slug}`);
  return null;
}

export default function Page() {
  // Extract the slug from window location in a client component
  const [eventSlug, setEventSlug] = useState<string>('');
  const [eventData, setEventData] = useState<EventData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get the slug from the URL path
    const pathSegments = window.location.pathname.split('/');
    const slug = pathSegments[pathSegments.length - 1];
    setEventSlug(slug);
  }, []);

  useEffect(() => {
    const fetchEventData = async () => {
      if (eventSlug) {
        setIsLoading(true);
        // Record start time for performance measurement
        const startTime = Date.now();

        const data = await getEventData(eventSlug);

        // Calculate and log duration
        const duration = Date.now() - startTime;
        console.log(`getEventData took ${duration}ms`);

        setEventData(data);
        setIsLoading(false);
      }
    };

    if (eventSlug) {
      void fetchEventData(); // Using void operator to explicitly mark promise as ignored
    }
  }, [eventSlug]);

  if (isLoading) {
    return <LoadingPage />;
  }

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
