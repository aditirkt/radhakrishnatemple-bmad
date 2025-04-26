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

type SponsorshipProps = {
  eventSlug: string;
};

export default function Sponsorship({ eventSlug }: SponsorshipProps) {
  const [sevasData, setSevasData] = useState<SevasData | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>([]);

  const fetchEvent = async (slug: string): Promise<void> => {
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
      const sevas = liveStream.EventSevas;

      await fetchPaymentHistory(sevas.map(({ id }) => id));

      setSevasData({ uuid, sevas, eventSlug: fetchedEventSlug });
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
    if (!sevasData && eventSlug) {
      const updatedSlug = eventSlug;
      // Fix floating promise by using void operator
      void fetchEvent(updatedSlug);
    }
  }, [sevasData, eventSlug]);

  return (
    <div className="flex flex-col items-center py-16" id="seva">
      {sevasData && (
        <>
          <div>
            <h2 className="mb-12 text-center font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-primaryDark">
              Seva Opportunities
            </h2>
            <p className="text-center font-cinzel text-base uppercase text-gold">
              Your generous support helps us organize community events and maintain the temple&apos;s activities.
            </p>
          </div>
          <SevaOpportunities
            slug={sevasData.eventSlug}
            eventSevas={sevasData.sevas.filter(
              (seva) =>
                ![
                  'navchandi havan participation',
                  'navChandi havan pramukh yajman',
                  'durga maa saari',
                  'mata ki chunri',
                  'poornahuti and aarti',
                  'durgashtami havan group participation',
                  'mata ka shringaar for a day',
                ].includes(
                  seva.Title?.trim().toLowerCase(), // Improved casing logic
                ),
            )}
            sevaOpportunitiesPaymentHistory={paymentHistory.filter(
              (payment) =>
                ![
                  'navchandi havan participation',
                  'navChandi havan pramukh yajman',
                  'durga maa saari',
                  'mata ki chunri',
                  'poornahuti and aarti',
                  'durgashtami havan group participation',
                  'mata ka shringaar for a day',
                ].includes(payment.sevaOpportunity?.trim().toLowerCase()), // Same filter logic applied
            )}
          />
        </>
      )}
    </div>
  );
}
