'use client';

import { useEffect, useState } from 'react';
import qs from 'qs';

import { SevaOpportunities } from '../donation-page/sevas-donations/seva-opportunities';
import { EventData, Seva } from '../donation-page/sevas-donations/types';
import { SevaOpportunitiesPaymentHistory } from '../../utils/helpers';
import { api } from '../donation-page/sevas-donations/api/axios';

type SevasData = {
  uuid: string;
  sevas: Seva[];
  eventSlug: string;
};

// Define type for preloaded data
type SponsorshipPreloadedData = {
  sevas: Seva[];
  paymentHistory: SevaOpportunitiesPaymentHistory[];
  title: string;
  desc: string;
};

type SponsorshipProps = {
  eventSlug: string;
  preloadedData?: SponsorshipPreloadedData; // Make this optional
};

export default function Sponsorship({ eventSlug, preloadedData }: SponsorshipProps) {
  const [sevasData, setSevasData] = useState<SevasData | null>(
    preloadedData ? { uuid: '', sevas: preloadedData.sevas, eventSlug } : null,
  );
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>(
    preloadedData?.paymentHistory || [],
  );
  const [title, setTitle] = useState<string>(preloadedData?.title || '');
  const [desc, setDesc] = useState<string>(preloadedData?.desc || '');

  const fetchEvent = async (slug: string): Promise<void> => {
    // If we already have preloaded data, skip the fetch
    if (preloadedData) {
      return;
    }

    const query = {
      filters: {
        EventURLSlug: {
          $eq: slug,
        },
      },
      fields: ['uuid', 'LiveStreams', 'Schedule', 'EventURLSlug'],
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
      const fetchedEventSlug = data[0]?.attributes.EventURLSlug;
      const liveStream = data[0]?.attributes?.LiveStreams?.data?.attributes;
      const sevas = liveStream?.EventSevas ?? [];
      // Fix the TypeScript errors by ensuring these are strings
      const fetchedTitle = liveStream?.Title ? String(liveStream.Title) : '';
      const fetchedDesc = liveStream?.Description ? String(liveStream.Description) : '';

      await fetchPaymentHistory(sevas.map(({ id }) => id));

      setSevasData({ uuid, sevas, eventSlug: fetchedEventSlug });
      setTitle(fetchedTitle);
      setDesc(fetchedDesc);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchPaymentHistory = async (ids: number[]): Promise<void> => {
    // Skip fetching if we have preloaded data
    if (preloadedData) {
      return;
    }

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
    if (!sevasData && eventSlug && !preloadedData) {
      void fetchEvent(eventSlug);
    }
  }, [sevasData, eventSlug, preloadedData]);

  // Filter excluded sevas
  const excludedSevas = [
    'navchandi havan participation',
    'navchandi havan pramukh yajman',
    'durga maa saari',
    'mata ki chunri',
    'poornahuti and aarti',
    'durgashtami havan group participation',
    'mata ka shringaar for a day',
  ];

  // Function to filter sevas
  const filterSevas = (sevas: Seva[]) => {
    return sevas.filter((seva) => !excludedSevas.includes(seva.Title?.trim().toLowerCase() ?? ''));
  };

  // Function to filter payment history
  const filterPaymentHistory = (history: SevaOpportunitiesPaymentHistory[]) => {
    return history.filter((payment) => !excludedSevas.includes(payment.sevaOpportunity?.trim().toLowerCase() ?? ''));
  };

  return (
    <div className="flex flex-col items-center py-16" id="seva">
      {/* Display content if we have data from either source */}
      {(sevasData || preloadedData) && (
        <>
          <div>
            <h2 className="mb-12 text-center font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-primaryDark">
              {title}
              <br />
              <span className="relative italic text-primary">
                Seva
                <span className="absolute bottom-0 left-0 h-1 w-full rounded-full bg-primary"></span>
              </span>{' '}
              Opportunities
            </h2>
            <p className="text-center text-base font-cinzel uppercase text-gold">
              {desc
                ? desc
                : "Your generous support helps us organize community events and maintain the temple's activities."}
            </p>
          </div>

          <SevaOpportunities
            slug={sevasData?.eventSlug || eventSlug}
            eventSevas={filterSevas(sevasData?.sevas || preloadedData?.sevas || [])}
            sevaOpportunitiesPaymentHistory={filterPaymentHistory(paymentHistory)}
          />

          {eventSlug === 'akshaya-tritiya' && (
            <div className="mt-8 text-center font-cinzel text-base text-primaryDark">
              <p className="mb-2 text-xl font-bold">Thank you for your generous offering!</p>
              <p className="mb-2">
                Your support on Akshaya Tritiya brings blessings of abundance and spiritual joy. Please share your
                donation details and the Seva(s) you have helped with, so we can acknowledge your sacred contribution.
              </p>

              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSfgXLFm3gmLR937udl7HvaabT4_PsT0sna0EU-41GYyBHI3MA/viewform"
                className="italic text-primary underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Click here!
              </a>
            </div>
          )}
        </>
      )}
    </div>
  );
}
