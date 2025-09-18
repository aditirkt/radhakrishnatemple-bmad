'use client';

import type { SevaOpportunitiesPaymentHistory } from '@/utils/helpers';

import { useEffect, useState, Suspense } from 'react';

import { useSearchParams } from 'next/navigation';
import qs from 'qs';

import { SevaOpportunities } from './sevas-donations/seva-opportunities';
import { EventData, Seva } from './sevas-donations/types';
import { api } from './sevas-donations/api/axios';

type SevasData = {
  uuid: string;
  sevas: Seva[];
  title: string;
  description: string;
};

// Add the missing EventBannerProps interface
interface EventBannerProps {
  title: string;
  description: string;
}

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

// Event Banner Component
function EventBanner({
  title,
  description,
  filteredSevaType,
}: EventBannerProps & { filteredSevaType?: string | null }) {
  return (
    <section
      className="relative h-[700px] flex items-center justify-center rounded-b-[50px] px-4 sm:px-12 mb-12"
      style={{
        backgroundImage: `url('${`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/kirtans.jpg`}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center bottom',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Overlay Filter */}
      <div className="absolute inset-0 bg-black bg-opacity-50 rounded-b-[50px]"></div>
      {/* Content Container - Positioned at Bottom */}
      <div className="text-white max-w-4xl px-6 sm:px-12 text-center z-10 relative pb-8">
        {/* Text with highlight/shadow effect */}
        <h2 className="mb-4 text-center font-[Marcellus] text-[28px] md:text-[36px] lg:text-[40px] leading-tight text-white">
          {title || ''} Seva Opportunities
        </h2>
        {filteredSevaType && (
          <div className="mb-4 px-4 py-2 bg-gold/20 rounded-lg border border-gold/30">
            <p className="text-gold font-cinzel text-sm uppercase tracking-wider">Showing: {filteredSevaType}</p>
          </div>
        )}
        <div className="max-w-2xl mx-auto mb-2">
          <hr className="mb-2 border-white dark:border-white" />
          <hr className="mx-6 border-white dark:border-white" />
        </div>
        <p className="text-base mb-2 text-white">Support Radha Krishna Temple to host this event by donating today.</p>
        <p className="text-center font-cinzel text-sm uppercase text-gold">
          {description
            ? description
            : "Your generous support helps us organize community events and maintain the temple's activities."}
        </p>
      </div>
    </section>
  );
}

// Updated SponsorshipContent component
function SponsorshipContent() {
  const [sevasData, setSevasData] = useState<SevasData | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const slug = searchParams.get('slug');
  const sevaType = searchParams.get('seva');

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
      const fetchedTitle = liveStream?.Title ?? '';
      const fetchedDesc = liveStream?.Description ?? '';

      // Filter sevas based on seva type if provided
      let filteredSevas = sevas;
      if (sevaType) {
        filteredSevas = sevas.filter((seva) => seva.Title.toLowerCase().includes(sevaType.toLowerCase()));
      }

      // Fetch payment history and set sevas data
      await fetchPaymentHistory(filteredSevas.map(({ id }) => id));
      setSevasData({
        uuid,
        sevas: filteredSevas,
        title: fetchedTitle,
        description: fetchedDesc,
      });
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching event:', error);
      setError(error instanceof Error ? error.message : 'An unknown error occurred');
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (slug) {
      setSevasData(null); // Reset data when parameters change
      void fetchEvent(slug);
    }
  }, [slug, sevaType]);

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
      <EventBanner
        title={sevasData?.title || ''}
        description={sevasData?.description || ''}
        filteredSevaType={sevaType}
      />
      <div className="flex items-center justify-center min-h-screen">
        <section className="pb-16 px-8 bg-white50 shadow-xl relative z-10 rounded-tl-3xl rounded-tr-3xl" id="support">
          <div className="text-center">
            <div className="flex flex-col items-center">
              {sevasData ? (
                sevasData.sevas.length > 0 ? (
                  <SevaOpportunities
                    slug={slug as string}
                    eventSevas={sevasData.sevas}
                    sevaOpportunitiesPaymentHistory={paymentHistory}
                  />
                ) : (
                  <div className="text-center py-12">
                    <h3 className="text-2xl font-cinzel text-primaryDark mb-4">No Matching Sevas Found</h3>
                    <p className="text-gray-600 mb-4">
                      No seva opportunities match "{sevaType}". Please try a different search term or remove the filter.
                    </p>
                    <a
                      href={`/donation-page?slug=${slug}`}
                      className="inline-block px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors"
                    >
                      View All Seva Opportunities
                    </a>
                  </div>
                )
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
    <Suspense fallback={<LoadingSpinner />}>
      <SponsorshipContent />
    </Suspense>
  );
}
