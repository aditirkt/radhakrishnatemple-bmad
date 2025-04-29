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
  const [title, setTitle] = useState<string>('');
  const [desc, setDesc] = useState<string>('');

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
      const sevas = liveStream?.EventSevas ?? [];
      const fetchedTitle = liveStream?.Title ?? '';
      const fetchedDesc = liveStream?.Description ?? '';

      await fetchPaymentHistory(sevas.map(({ id }) => id));

      setSevasData({ uuid, sevas, eventSlug: fetchedEventSlug });
      setTitle(fetchedTitle);
      setDesc(fetchedDesc);
    } catch (error) {
      console.error(error);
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
      void fetchEvent(eventSlug);
    }
  }, [sevasData, eventSlug]);

  return (
    <div className="flex flex-col items-center py-16" id="seva">
      {sevasData && (
        <>
          <div>
            <h2 className="mb-12 text-center font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight text-primaryDark">
              {title}{' '}
              <span className="text-primary relative italic">
                Seva
                <span className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full"></span>
              </span>{' '}
              Opportunities
            </h2>
            <p className="text-center font-cinzel text-base uppercase text-gold">
              {desc
                ? desc
                : "Your generous support helps us organize community events and maintain the temple's activities."}
            </p>
          </div>

          <SevaOpportunities
            slug={sevasData.eventSlug}
            eventSevas={sevasData.sevas.filter(
              (seva) =>
                ![
                  'navchandi havan participation',
                  'navchandi havan pramukh yajman',
                  'durga maa saari',
                  'mata ki chunri',
                  'poornahuti and aarti',
                  'durgashtami havan group participation',
                  'mata ka shringaar for a day',
                ].includes(seva.Title?.trim().toLowerCase() ?? ''),
            )}
            sevaOpportunitiesPaymentHistory={paymentHistory.filter(
              (payment) =>
                ![
                  'navchandi havan participation',
                  'navchandi havan pramukh yajman',
                  'durga maa saari',
                  'mata ki chunri',
                  'poornahuti and aarti',
                  'durgashtami havan group participation',
                  'mata ka shringaar for a day',
                ].includes(payment.sevaOpportunity?.trim().toLowerCase() ?? ''),
            )}
          />

          {eventSlug === 'akshaya-tritiya' && (
            <div className="text-center font-cinzel text-base text-primaryDark mt-8">
              <p className="mb-2 font-bold text-xl">Thank you for your generous offering!</p>
              <p className="mb-2">
                Your support on Akshaya Tritiya brings blessings of abundance and spiritual joy. Please share your
                donation details and the Seva(s) you’ve helped with, so we can acknowledge your sacred contribution.
              </p>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSfgXLFm3gmLR937udl7HvaabT4_PsT0sna0EU-41GYyBHI3MA/viewform"
                className="text-primary italic underline"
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
