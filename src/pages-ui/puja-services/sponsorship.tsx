'use client';

import { useEffect, useState } from 'react';

import React from 'react';

import qs from 'qs';

import { SevaOpportunitiesPaymentHistory } from './../../utils/helpers';

import { SevaOpportunities } from './../donation-page/sevas-donations/seva-opportunities';

import { EventData, Seva } from './../donation-page/sevas-donations/types';

import { api } from './../donation-page/sevas-donations/api/axios';

type SevasData = {
  uuid: string;
  sevas: Seva[];
};

export default function Sponsorship() {
  const [sevasData, setSevasData] = useState<SevasData | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>([]);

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

  // Filter recurring poojas based on description
  const filterRecurringPoojas = (sevas: Seva[]): { recurring: Seva[]; regular: Seva[] } => {
    const recurringKeywords = ['Once a week', 'Once a week year long', 'Once a month', 'Every month for 12 months'];

    const recurring = sevas.filter((seva) =>
      recurringKeywords.some((keyword) => seva.Description && seva.Description.includes(keyword)),
    );

    const regular = sevas.filter(
      (seva) => !recurringKeywords.some((keyword) => seva.Description && seva.Description.includes(keyword)),
    );

    return { recurring, regular };
  };

  // Filter poojas by title categories
  const filterPoojasByTitle = (
    sevas: Seva[],
  ): { havan: Seva[]; abhishek: Seva[]; nakshatra: Seva[]; other: Seva[] } => {
    const recurringKeywords = ['Once a week', 'Once a week year long', 'Once a month', 'Every month for 12 months'];

    const havan = sevas.filter(
      (seva) =>
        seva.Title &&
        seva.Title.includes('Havan') &&
        !recurringKeywords.some((keyword) => seva.Description && seva.Description.includes(keyword)),
    );

    const abhishek = sevas.filter(
      (seva) =>
        seva.Title &&
        seva.Title.includes('Abhishek') &&
        !recurringKeywords.some((keyword) => seva.Description && seva.Description.includes(keyword)),
    );

    const nakshatraKeywords = [
      'Magha Shanti',
      'Jayshta Shanti',
      'Moola Shanti',
      'Hiranya Shraddh Tarpan',
      'Yearly Shraddh',
      'Shraddh Pooja 12th/13th Day - Dwadasha Trayodasha Pind Pooja',
    ];

    const nakshatra = sevas.filter(
      (seva) =>
        nakshatraKeywords.some((keyword) => seva.Title && seva.Title.includes(keyword)) &&
        !recurringKeywords.some((keyword) => seva.Description && seva.Description.includes(keyword)),
    );

    const other = sevas.filter((seva) => {
      const isHavan = seva.Title && seva.Title.includes('Havan');
      const isAbhishek = seva.Title && seva.Title.includes('Abhishek');
      const isNakshatra = nakshatraKeywords.some((keyword) => seva.Title && seva.Title.includes(keyword));
      const isRecurring = recurringKeywords.some((keyword) => seva.Description && seva.Description.includes(keyword));

      return !isHavan && !isAbhishek && !isNakshatra && !isRecurring;
    });

    return { havan, abhishek, nakshatra, other };
  };

  useEffect(() => {
    if (!sevasData) {
      void fetchEvent('puja-services');
    }
  }, [sevasData, fetchEvent]);

  return (
    <div className="flex flex-col items-center py-16" data-aos="fade-right" id="seva">
      <div className="relative mb-20 text-center">
        <div className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 transform bg-primary/30 sm:w-24 md:w-32"></div>
        <h2
          className="mt-8 font-marcellus text-4xl font-bold text-primary md:text-5xl lg:text-6xl"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          Puja Services
        </h2>
        <p
          className="mx-auto mt-6 max-w-2xl text-lg text-gray-600"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="100"
        >
          For all other pooja services including Homa, Special Poojas on Request, please complete the online form or
          contact +1 (817) 683-3424
        </p>
        <div className="mx-auto mt-8 flex justify-center space-x-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/30"></span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/60"></span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/90"></span>
        </div>
      </div>

      {sevasData ? (
        <>
          {/* Special Pujas Section */}
          {(() => {
            const { other } = filterPoojasByTitle(sevasData.sevas);
            if (other.length > 0) {
              return (
                <div className="w-full max-w-7xl">
                  <h3
                    className="text-center font-marcellus text-3xl font-bold text-primary mb-8"
                    data-aos="fade-up"
                    data-aos-duration="800"
                  >
                    Special Pujas
                  </h3>
                  <SevaOpportunities
                    slug="puja-services"
                    eventSevas={other}
                    sevaOpportunitiesPaymentHistory={paymentHistory}
                  />
                </div>
              );
            }
            return null;
          })()}

          {/* Recurring Poojas Section */}
          {(() => {
            const { recurring } = filterRecurringPoojas(sevasData.sevas);
            if (recurring.length > 0) {
              return (
                <div className="w-full max-w-7xl mb-16">
                  <h3
                    className="text-center font-marcellus text-3xl font-bold text-primary mb-8"
                    data-aos="fade-up"
                    data-aos-duration="800"
                  >
                    Recurring Poojas
                  </h3>
                  <SevaOpportunities
                    slug="puja-services"
                    eventSevas={recurring}
                    sevaOpportunitiesPaymentHistory={paymentHistory}
                  />
                </div>
              );
            }
            return null;
          })()}

          {/* Havan Section */}
          {(() => {
            const { havan } = filterPoojasByTitle(sevasData.sevas);
            if (havan.length > 0) {
              return (
                <div className="w-full max-w-7xl mb-16">
                  <h3
                    className="text-center font-marcellus text-3xl font-bold text-primary mb-8"
                    data-aos="fade-up"
                    data-aos-duration="800"
                  >
                    Havan
                  </h3>
                  <SevaOpportunities
                    slug="puja-services"
                    eventSevas={havan}
                    sevaOpportunitiesPaymentHistory={paymentHistory}
                  />
                </div>
              );
            }
            return null;
          })()}

          {/* ABHISHEK Section */}
          {(() => {
            const { abhishek } = filterPoojasByTitle(sevasData.sevas);
            if (abhishek.length > 0) {
              return (
                <div className="w-full max-w-7xl mb-16">
                  <h3
                    className="text-center font-marcellus text-3xl font-bold text-primary mb-8"
                    data-aos="fade-up"
                    data-aos-duration="800"
                  >
                    ABHISHEK
                  </h3>
                  <SevaOpportunities
                    slug="puja-services"
                    eventSevas={abhishek}
                    sevaOpportunitiesPaymentHistory={paymentHistory}
                  />
                </div>
              );
            }
            return null;
          })()}

          {/* NAKSHATRA POOJA Section */}
          {(() => {
            const { nakshatra } = filterPoojasByTitle(sevasData.sevas);
            if (nakshatra.length > 0) {
              return (
                <div className="w-full max-w-7xl mb-16">
                  <h3
                    className="text-center font-marcellus text-3xl font-bold text-primary mb-8"
                    data-aos="fade-up"
                    data-aos-duration="800"
                  >
                    NAKSHATRA POOJA
                  </h3>
                  <SevaOpportunities
                    slug="puja-services"
                    eventSevas={nakshatra}
                    sevaOpportunitiesPaymentHistory={paymentHistory}
                  />
                </div>
              );
            }
            return null;
          })()}
        </>
      ) : null}
    </div>
  );
}
