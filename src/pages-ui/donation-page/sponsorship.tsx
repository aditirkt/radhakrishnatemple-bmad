'use client';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SevaOpportunities } from './sevas-donations/seva-opportunities';
import qs from 'qs';
import { EventData, Seva } from './sevas-donations/types';
import type { SevaOpportunitiesPaymentHistory } from '@/utils/helpers'; // Change to type import
import { api } from './sevas-donations/api/axios';

type SevasData = {
  uuid: string;
  sevas: Seva[];
};

// Create a component that uses useSearchParams
function SponsorshipContent() {
  const [sevasData, setSevasData] = useState<SevasData | null>(null);
  // Fix the useState syntax
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>([]);

  // Get the dynamic slug from the URL query parameter
  const searchParams = useSearchParams();
  const slug = searchParams.get('slug');

  const fetchEvent = async (slug: string): Promise<void> => {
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
    try {
      const response = await fetch(
        process.env.NEXT_PUBLIC_STRAPI_URL + '/appevents?' + qs.stringify(query, { encodeValuesOnly: true }),
      );
      const { data } = (await response.json()) as { data: EventData[] };
      const uuid = data[0]?.attributes.uuid;
      const liveStream = data[0]?.attributes?.LiveStreams?.data?.attributes;
      const sevas = liveStream.EventSevas;
      await fetchPaymentHistory(sevas.map(({ id }) => id));
      setSevasData({ uuid, sevas });
    } catch (error) {
      console.log(error);
    }
  };

  const fetchPaymentHistory = async (ids: number[]): Promise<void> => {
    try {
      const response = await api.post<SevaOpportunitiesPaymentHistory[]>('/seva-opportunities/payment-history', {
        sevaIds: ids,
      });
      setPaymentHistory(response.data);
    } catch {
      setPaymentHistory([]);
    }
  };

  useEffect(() => {
    if (slug && !sevasData) {
      fetchEvent(slug);
    }
  }, [slug, sevasData]);

  return (
    <div className="tracking-widest bg-white50">
      <div className="flex items-center justify-center min-h-screen">
        {/* Donations */}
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
                Your generous support helps us organize community events and maintain the temple's activities.
              </p>
              {sevasData ? (
                <SevaOpportunities
                  slug={slug as string}
                  eventSevas={sevasData.sevas}
                  sevaOpportunitiesPaymentHistory={paymentHistory}
                />
              ) : (
                <p>Loading...</p>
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
