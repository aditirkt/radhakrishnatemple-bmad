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
      void fetchEvent('dallas-ltp-with-swami-mukundananda');
    }
  }, [sevasData, fetchEvent]);

  return (
    <div className="flex flex-col items-center py-16 bg-white" data-aos="fade-right" id="seva">
      <h2 data-aos="fade-up" className="text-center mb-6 text-4xl md:text-5xl font-marcellus text-primary">
        Sponsorship Opportunities
      </h2>
      <p className="text-black text-2xl md:text-2xl font-semibold font-lato max-w-4xl text-center">
        Support Spiritual Growth & Life Transformation!
      </p>
      {sevasData ? (
        <SevaOpportunities
          slug="dallas-ltp-with-swami-mukundananda"
          eventSevas={sevasData.sevas}
          sevaOpportunitiesPaymentHistory={paymentHistory}
        />
      ) : null}
    </div>
  );
}
