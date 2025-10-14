'use client';

import { useEffect, useState } from 'react';

import React from 'react';

import qs from 'qs';

import { useSearchParams } from 'next/navigation';

import { SevaOpportunitiesPaymentHistory } from './../../utils/helpers';

import { SevaOpportunities } from './../donation-page/sevas-donations/seva-opportunities';

import { EventData, Seva } from './../donation-page/sevas-donations/types';

import { api } from './../donation-page/sevas-donations/api/axios';

type SevasData = {
  uuid: string;
  sevas: Seva[];
};

// Seva categories
const DIYA_SEVAS = ['offer diyas ($1/diya)'];
const POOJA_SEVAS = ['diwali special pooja package', 'dhanteras & laxmi pooja', 'diwali pooja'];
const ALL_SPECIAL_SEVAS = [...DIYA_SEVAS, ...POOJA_SEVAS];

export default function Sponsorship() {
  const [sevasData, setSevasData] = useState<SevasData | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>([]);
  const searchParams = useSearchParams();
  const preselectedSeva = searchParams.get('seva');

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

  // Helper functions
  const normalizeTitle = (title?: string) => title?.trim().toLowerCase() ?? '';

  const filterSevasByCategory = (sevas: Seva[], categories: string[], exclude = false) => {
    return sevas.filter((seva) => {
      const matches = categories.includes(normalizeTitle(seva.Title));
      return exclude ? !matches : matches;
    });
  };

  const filterPaymentsByCategory = (
    payments: SevaOpportunitiesPaymentHistory[],
    categories: string[],
    exclude = false,
  ) => {
    return payments.filter((payment) => {
      const correspondingSeva = sevasData?.sevas.find(
        (seva) => normalizeTitle(seva.Title) === normalizeTitle(payment.sevaOpportunity),
      );
      const matches = categories.includes(normalizeTitle(payment.sevaOpportunity));
      return (exclude ? !matches : matches) && correspondingSeva;
    });
  };

  useEffect(() => {
    if (!sevasData) {
      void fetchEvent('diwali');
    }
  }, [sevasData, fetchEvent]);

  return (
    <div className="flex flex-col items-center py-16" data-aos="fade-right" id="seva">
      {/* <div className="relative mb-6 text-center">
        <div className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 transform bg-primary/30 sm:w-24 md:w-32"></div>
        <h2
          className="mt-8 font-marcellus text-4xl font-bold text-primary md:text-5xl lg:text-6xl"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          Seva Opportunities
        </h2>
        <p
          className="mx-auto mt-6 max-w-2xl text-lg text-gray-600"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-delay="100"
        >
          Your generous support helps us organize community events and maintain the temple’s activities.
        </p>
      </div> */}

      {sevasData ? (
        <>
          {/* Sponsor diyas Section */}
          <div className="mb-8 text-center">
            <h2
              className="mt-8 font-marcellus text-4xl font-bold text-primary md:text-5xl lg:text-6xl"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              Sponsor diyas
            </h2>
            <SevaOpportunities
              slug="diwali"
              eventSevas={filterSevasByCategory(sevasData.sevas, DIYA_SEVAS)}
              sevaOpportunitiesPaymentHistory={filterPaymentsByCategory(paymentHistory, DIYA_SEVAS)}
              preselectedSeva={preselectedSeva}
            />
          </div>

          {/* Diwali Special Pooja Package Section */}
          <div className="mt-8 border-t border-gray-100">
            <h2
              className="mt-8 font-marcellus text-center text-4xl font-bold text-primary md:text-5xl lg:text-6xl"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              Diwali Special Pooja
            </h2>
            <SevaOpportunities
              slug="diwali"
              eventSevas={filterSevasByCategory(sevasData.sevas, POOJA_SEVAS)}
              sevaOpportunitiesPaymentHistory={filterPaymentsByCategory(paymentHistory, POOJA_SEVAS)}
              preselectedSeva={preselectedSeva}
            />
          </div>

          {/* General Seva Opportunities Section */}
          <div className="mt-8 border-t border-gray-100">
            <h2
              className="mt-8 font-marcellus text-center text-4xl font-bold text-primary md:text-5xl lg:text-6xl"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              General Seva Opportunities
            </h2>
            <SevaOpportunities
              slug="diwali"
              eventSevas={filterSevasByCategory(sevasData.sevas, ALL_SPECIAL_SEVAS, true)}
              sevaOpportunitiesPaymentHistory={filterPaymentsByCategory(paymentHistory, ALL_SPECIAL_SEVAS, true)}
              preselectedSeva={preselectedSeva}
            />
          </div>
        </>
      ) : null}
    </div>
  );
}
