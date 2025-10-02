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

export default function Sponsorship() {
  const [sevasData, setSevasData] = useState<SevasData | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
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

  // Filter sevas based on search query
  const filterSevasBySearch = (sevas: Seva[]): Seva[] => {
    if (!searchQuery.trim()) return sevas;

    const query = searchQuery.toLowerCase().trim();
    return sevas.filter((seva) => {
      const title = seva.Title?.toLowerCase() || '';
      const description = seva.Description?.toLowerCase() || '';
      return title.includes(query) || description.includes(query);
    });
  };

  useEffect(() => {
    if (!sevasData) {
      void fetchEvent('diwali-mahotsav');
    }
  }, [sevasData, fetchEvent]);

  return (
    <div className="flex flex-col items-center py-16" data-aos="fade-right" id="seva">
      <div className="relative mb-6 text-center">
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
      </div>

      {/* Search Input */}
      {sevasData && (
        <div className="w-full max-w-2xl mb-12" data-aos="fade-up" data-aos-duration="800">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for Diwali seva opportunities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 text-lg border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors duration-200 text-primaryDark placeholder-gray-400"
            />
            <svg
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          {searchQuery && (
            <p className="mt-2 text-sm text-gray-500 text-center">
              Showing results for: <span className="font-semibold text-primary">&ldquo;{searchQuery}&rdquo;</span>
            </p>
          )}
        </div>
      )}

      {sevasData ? (
        <>
          {/* Diwali Special Pooja Package Section */}
          <div className="mb-12">
            <h3 className="mb-8 text-center font-[Marcellus] text-[24px] md:text-[28px] lg:text-[32px] text-primaryDark">
              Diwali Special Pooja
            </h3>
            <SevaOpportunities
              slug="diwali-mahotsav"
              eventSevas={filterSevasBySearch(
                sevasData.sevas.filter((seva) =>
                  [
                    'diwali special pooja package',
                    'dhanteras & laxmi pooja',
                    'diwali pooja',
                    'offer a diya ($1/diya in multiples of 5)',
                  ].includes(seva.Title?.trim().toLowerCase() ?? ''),
                ),
              )}
              sevaOpportunitiesPaymentHistory={paymentHistory.filter((payment) => {
                // Find the corresponding seva to check its price
                const correspondingSeva = sevasData.sevas.find(
                  (seva) => seva.Title?.trim().toLowerCase() === payment.sevaOpportunity?.trim().toLowerCase(),
                );

                return (
                  [
                    'diwali special pooja package',
                    'dhanteras & laxmi pooja',
                    'diwali pooja',
                    'offer a diya ($1/diya in multiples of 5)',
                  ].includes(payment.sevaOpportunity?.trim().toLowerCase() ?? '') && correspondingSeva
                );
              })}
              preselectedSeva={preselectedSeva}
            />
          </div>

          {/* General Seva Opportunities Section */}
          <div>
            <h3 className="mb-8 text-center font-[Marcellus] text-[24px] md:text-[28px] lg:text-[32px] text-primaryDark">
              General Seva Opportunities
            </h3>
            <SevaOpportunities
              slug="diwali-mahotsav"
              eventSevas={filterSevasBySearch(
                sevasData.sevas.filter(
                  (seva) =>
                    ![
                      'diwali special pooja package',
                      'dhanteras & laxmi pooja',
                      'diwali pooja',
                      'offer a diya ($1/diya in multiples of 5)',
                    ].includes(seva.Title?.trim().toLowerCase() ?? ''),
                ),
              )}
              sevaOpportunitiesPaymentHistory={paymentHistory.filter((payment) => {
                // Find the corresponding seva to check its price
                const correspondingSeva = sevasData.sevas.find(
                  (seva) => seva.Title?.trim().toLowerCase() === payment.sevaOpportunity?.trim().toLowerCase(),
                );

                return (
                  ![
                    'diwali special pooja package',
                    'dhanteras & laxmi pooja',
                    'diwali pooja',
                    'offer a diya ($1/diya in multiples of 5)',
                  ].includes(payment.sevaOpportunity?.trim().toLowerCase() ?? '') && correspondingSeva
                );
              })}
              preselectedSeva={preselectedSeva}
            />
          </div>

          {/* No Results Message */}
          {searchQuery &&
            (() => {
              const allFilteredSevas = [
                ...filterSevasBySearch(
                  sevasData.sevas.filter((seva) =>
                    [
                      'diwali special pooja package',
                      'dhanteras & laxmi pooja',
                      'diwali pooja',
                      'offer a diya ($1/diya in multiples of 5)',
                    ].includes(seva.Title?.trim().toLowerCase() ?? ''),
                  ),
                ),
                ...filterSevasBySearch(
                  sevasData.sevas.filter(
                    (seva) =>
                      ![
                        'diwali special pooja package',
                        'dhanteras & laxmi pooja',
                        'diwali pooja',
                        'offer a diya ($1/diya in multiples of 5)',
                      ].includes(seva.Title?.trim().toLowerCase() ?? ''),
                  ),
                ),
              ];

              if (allFilteredSevas.length === 0) {
                return (
                  <div className="w-full max-w-2xl text-center py-16" data-aos="fade-up" data-aos-duration="800">
                    <div className="text-gray-400 mb-4">
                      <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.47-.881-6.08-2.33"
                        />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">No seva opportunities found</h3>
                    <p className="text-gray-500">
                      No seva opportunities match your search for &ldquo;{searchQuery}&rdquo;. Try a different search
                      term.
                    </p>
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
