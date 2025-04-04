'use client';
import React from 'react';

import type { SevaOpportunitiesPaymentHistory } from './../../utils/helpers';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import qs from 'qs';

import { SevaOpportunities } from './sevas-donations/seva-opportunities';
import { EventData, Seva } from './sevas-donations/types';
import { api } from './sevas-donations/api/axios';

type SevasData = {
  uuid: string;
  sevas: Seva[];
};

// Loading spinner component
function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white50">
      <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-lg text-primary font-medium">Loading Seva Opportunities...</p>
      <p className="text-sm text-gray-600 mt-2">Please wait while we fetch the event details</p>
    </div>
  );
}

// Create a component that uses useSearchParams
function SponsorshipContent() {
  const [sevasData, setSevasData] = useState<SevasData | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Get the dynamic slug from the URL query parameter
  const searchParams = useSearchParams();
  const slug = searchParams.get('slug');

  const fetchEvent = async (slug: string): Promise<void> => {
    try {
      const query = {
        filters: {
          EventURLSlug: {
            $eq: slug,
          },
        },
        fields: ['uuid', 'LiveStreams', 'Schedule'],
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
            },
          },
        },
      };

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_STRAPI_URL}/appevents?${qs.stringify(query, { encodeValuesOnly: true })}`,
      );

      if (!response.ok) {
        throw new Error('Failed to fetch event data');
      }

      const { data } = (await response.json()) as { data: EventData[] };

      if (!data || data.length === 0) {
        throw new Error('No event data found');
      }

      const uuid = data[0]?.attributes.uuid;
      const liveStream = data[0]?.attributes?.LiveStreams?.data?.attributes;
      const sevas = liveStream.EventSevas;

      // Fetch payment history and set sevas data
      await fetchPaymentHistory(sevas.map(({ id }) => id));
      setSevasData({ uuid, sevas });
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching event:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
      setIsLoading(false);
    }
  };

  const fetchPaymentHistory = async (ids: number[]): Promise<void> => {
    try {
      const response = await api.post<SevaOpportunitiesPaymentHistory[]>('/seva-opportunities/payment-history', {
        sevaIds: ids,
      });
      setPaymentHistory(response.data);
    } catch (error) {
      console.error('Error fetching payment history:', error);
      setPaymentHistory([]);
    }
  };

  useEffect(() => {
    if (slug && !sevasData) {
      void fetchEvent(slug);
    }
  }, [slug, sevasData]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white50">
        <div className="p-6 max-w-md bg-white50 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Event</h2>
          <p className="text-primaryDark">{error}</p>
          <button
            onClick={() => {
              setIsLoading(true);
              setError(null);
              void fetchEvent(slug as string);
            }}
            className="mt-4 px-4 py-2 bg-primary text-white rounded hover:bg-primary/80 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="tracking-widest bg-white50">
      <div className="flex items-center justify-center min-h-screen">
        <section
          className="py-16 px-8 bg-white50 shadow-xl relative z-10 rounded-tl-3xl rounded-tr-3xl mt-32"
          id="support"
        >
          <div className="text-center">
            <h2 className="text-4xl font-bold text-primary mb-4">Support the Event</h2>
            <div className="max-w-2xl mx-auto mb-6">
              <hr className="mb-2 border-black dark:border-black" />
              <hr className="mx-6 border-black dark:border-black" />
            </div>
            <p className="text-lg mb-6 text-black">
              Support Radha Krishna Temple to host this event by donating today.
            </p>
            <div className="flex flex-col items-center">
              <p className="text-base text-black font-sans uppercase max-w-4xl text-center mb-12">
                Your generous support helps us organize community events and maintain the temple&apos;s activities.
              </p>
              {sevasData ? (
                <SevaOpportunities
                  slug={slug as string}
                  eventSevas={sevasData.sevas}
                  sevaOpportunitiesPaymentHistory={paymentHistory}
                />
              ) : (
                <p>No seva opportunities available</p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// Main component with Suspense
export default function Sponsorship() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SponsorshipContent />
    </Suspense>
  );
}
