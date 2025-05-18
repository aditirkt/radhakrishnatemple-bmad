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

  useEffect(() => {
    if (!sevasData) {
      void fetchEvent('dallas-yoga-fest');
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
        <div className="mx-auto mt-8 flex justify-center space-x-2">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/30"></span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/60"></span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/90"></span>
        </div>
      </div>

      {sevasData ? (
        <SevaOpportunities
          slug="dallas-yoga-fest"
          eventSevas={sevasData.sevas}
          sevaOpportunitiesPaymentHistory={paymentHistory}
        />
      ) : null}
    </div>
  );
}
