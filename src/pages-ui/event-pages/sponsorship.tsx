//sponsorship.tsx

'use client';

import { useState, useEffect } from 'react';

import qs from 'qs';

import { useEventData } from '@/modules/events/context/EventContext';

import { SevaOpportunities } from '../donation-page/sevas-donations/seva-opportunities';
import { EventData, Seva, SevaWithDate } from '../donation-page/sevas-donations/types';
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
  // Get shared data from context
  const { eventData: contextEventData } = useEventData();

  const [sevasData, setSevasData] = useState<SevasData | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>([]);
  const [title, setTitle] = useState<string>('');
  const [desc, setDesc] = useState<string>('');

  function isSeva(obj: unknown): obj is Seva {
    return typeof obj === 'object' && obj !== null && 'id' in obj;
  }

  // Helper function to check if a date is in the past
  const isDateInPast = (dateString: string): boolean => {
    try {
      const [year, month, day] = dateString.split('-').map(Number);
      const date = new Date(year, month - 1, day);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      date.setHours(0, 0, 0, 0);
      return date < today;
    } catch {
      return false;
    }
  };

  // Initialize sevas from context data if available
  useEffect(() => {
    if (contextEventData) {
      const uuid = contextEventData.uuid;
      let allSevas: Seva[] = [];

      // Add general EventSevas
      if (contextEventData.EventSevas) {
        const generalSevas = (contextEventData.EventSevas as unknown[]).filter(isSeva);
        allSevas = [...allSevas, ...generalSevas];
      }

      // Add schedule-specific sevas from liveStreamSchedule (only upcoming dates)
      if (contextEventData.liveStreamSchedule) {
        const scheduleSevas: Seva[] = [];

        contextEventData.liveStreamSchedule.forEach((scheduleItem) => {
          // Filter out past dates - only process schedule items with future dates
          if (isDateInPast(scheduleItem.Date)) {
            return;
          }

          if (scheduleItem.Sevas && Array.isArray(scheduleItem.Sevas)) {
            scheduleItem.Sevas.forEach((seva) => {
              if (isSeva(seva)) {
                // Add date information to schedule sevas
                const sevaWithDate: SevaWithDate = {
                  ...seva,
                  date: scheduleItem.Date,
                  scheduleTitle: scheduleItem.Details
                    ? scheduleItem.Details.replace(/<[^>]*>/g, '').trim()
                    : 'Sunday Satsang',
                  formattedDate: (() => {
                    // Parse date components to avoid timezone issues
                    const [year, month, day] = scheduleItem.Date.split('-').map(Number);
                    const date = new Date(year, month - 1, day);
                    return date.toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    });
                  })(),
                };
                scheduleSevas.push(sevaWithDate);
              }
            });
          }
        });

        allSevas = [...allSevas, ...scheduleSevas];
      }

      // Set the sevas data using context data
      setSevasData({
        uuid,
        sevas: allSevas,
        eventSlug,
      });

      // Set title and description from context if available
      if (contextEventData.LiveStreamTitle) {
        setTitle(contextEventData.LiveStreamTitle);
      }

      if (contextEventData.LiveStreamDescription) {
        setDesc(contextEventData.LiveStreamDescription);
      }

      // Fetch payment history for the sevas
      void fetchPaymentHistory(allSevas.map(({ id }) => id));
    }
  }, [contextEventData, eventSlug]);

  const fetchEvent = async (slug: string): Promise<void> => {
    // Skip if we already have the data from context
    if (contextEventData?.EventSevas) {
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
        process.env.NEXT_PUBLIC_STRAPI_URL + '/api/appevents?' + qs.stringify(query, { encodeValuesOnly: true }),
      );

      const { data } = (await response.json()) as { data: EventData[] };

      // Check if data array is empty or if first element doesn't exist
      if (!data || data.length === 0 || !data[0]) {
        return;
      }

      const uuid = data[0]?.attributes?.uuid;
      const fetchedEventSlug = data[0]?.attributes?.EventURLSlug;
      const liveStream = data[0]?.attributes?.LiveStreams?.data?.attributes;
      const sevas = liveStream?.EventSevas ?? [];
      // Fix the TypeScript errors by ensuring these are strings
      const fetchedTitle = liveStream?.Title ? String(liveStream.Title) : '';
      const fetchedDesc = liveStream?.Description ? String(liveStream.Description) : '';

      await fetchPaymentHistory(sevas.map(({ id }) => id));

      setSevasData({ uuid, sevas, eventSlug: fetchedEventSlug });
      setTitle(fetchedTitle);
      setDesc(fetchedDesc);
    } catch {
      // Handle error silently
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
          <div className="px-4 sm:px-12 md:px-24 lg:px-32">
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
            sevaOpportunitiesPaymentHistory={paymentHistory.filter((payment) => {
              // Find the corresponding seva to check its price
              const correspondingSeva = sevasData.sevas.find(
                (seva) => seva.Title?.trim().toLowerCase() === payment.sevaOpportunity?.trim().toLowerCase(),
              );

              return (
                ![
                  'navchandi havan participation',
                  'navchandi havan pramukh yajman',
                  'durga maa saari',
                  'mata ki chunri',
                  'poornahuti and aarti',
                  'durgashtami havan group participation',
                  'mata ka shringaar for a day',
                ].includes(payment.sevaOpportunity?.trim().toLowerCase() ?? '') && correspondingSeva
              );
            })}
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
