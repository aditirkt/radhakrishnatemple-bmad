'use client';

import { useEffect, useState } from 'react';

import React from 'react';

import qs from 'qs';

import { SevaOpportunitiesPaymentHistory } from '../../utils/helpers';

import { SevaOpportunities } from '../donation-page/sevas-donations/seva-opportunities';

import { EventData, Seva } from '../donation-page/sevas-donations/types';

import { api } from '../donation-page/sevas-donations/api/axios';

type SevasData = {
  uuid: string;
  sevas: Seva[];
};

interface SponsorshipProps {
  pujaType?: string | null;
}

export default function Sponsorship({ pujaType }: SponsorshipProps) {
  const [sevasData, setSevasData] = useState<SevasData | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter sevas based on puja type if specified
  const filterSevasByPujaType = (sevas: Seva[]): Seva[] => {
    if (!pujaType) return sevas;

    console.log('Filtering sevas by puja type:', pujaType);
    console.log(
      'Available sevas:',
      sevas.map((s) => ({ id: s.id, title: s.Title, description: s.Description })),
    );

    const filtered = sevas.filter((seva) => {
      const title = seva.Title?.toLowerCase() || '';
      const description = seva.Description?.toLowerCase() || '';
      const pujaTypeLower = pujaType.toLowerCase();

      // Check if the puja type matches the title or description
      const matches = title.includes(pujaTypeLower) || description.includes(pujaTypeLower);
      console.log(
        `Seva "${seva.Title}" - Title: "${title}", Description: "${description}", PujaType: "${pujaTypeLower}", Matches: ${matches}`,
      );

      return matches;
    });

    console.log(
      'Filtered sevas:',
      filtered.map((s) => ({ id: s.id, title: s.Title, description: s.Description })),
    );
    return filtered;
  };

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
      console.log('Fetching event with slug:', slug);
      console.log('Query:', JSON.stringify(query, null, 2));

      const response = await fetch(
        process.env.NEXT_PUBLIC_STRAPI_URL + '/appevents?' + qs.stringify(query, { encodeValuesOnly: true }),
      );

      const { data } = (await response.json()) as { data: EventData[] };
      console.log('API Response:', data);

      const uuid = data[0]?.attributes.uuid;
      const liveStream = data[0]?.attributes?.LiveStreams?.data?.attributes;
      const sevas = liveStream.EventSevas;

      console.log('UUID:', uuid);
      console.log('LiveStream:', liveStream);
      console.log('Sevas:', sevas);

      await fetchPaymentHistory(sevas.map(({ id }) => id));

      setSevasData({ uuid, sevas });
    } catch (error) {
      console.log('Error fetching event:', error);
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
      'Tarpan',
      'Yearly Shraddh',
      'Shraddh Pooja 12th/13th Day - Dwadasha Trayodasha Pind Pooja',
      'Shraddh Pooja (13th, 14th day)',
      'Varshik (yearly) Shraddh Pooja',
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

  // If puja type is specified, show only filtered results
  if (pujaType && sevasData) {
    const filteredSevas = filterSevasByPujaType(sevasData.sevas);

    if (filteredSevas.length === 0) {
      return (
        <div className="flex flex-col items-center py-16" data-aos="fade-right" id="seva">
          <div className="relative mb-20 text-center">
            <div className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 transform bg-primary/30 sm:w-24 md:w-32"></div>
            <h2
              className="mt-8 font-marcellus text-4xl font-bold text-primary md:text-5xl lg:text-6xl"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              {pujaType} Services
            </h2>
            <p
              className="mx-auto mt-6 max-w-2xl text-lg text-gray-600"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="100"
            >
              No specific {pujaType} services found. Please check back later or contact us for more information.
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col items-center py-16" data-aos="fade-right" id="seva">
        <div className="relative mb-20 text-center">
          <div className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 transform bg-primary/30 sm:w-24 md:w-32"></div>
          <h2
            className="mt-8 font-marcellus text-4xl font-bold text-primary md:text-5xl lg:text-6xl"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            {pujaType} Services
          </h2>
          <p
            className="mx-auto mt-6 max-w-2xl text-lg text-gray-600"
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay="100"
          >
            Available {pujaType} services for your spiritual needs.
          </p>
        </div>

        <div className="w-full max-w-7xl">
          <SevaOpportunities
            slug="puja-services"
            eventSevas={filteredSevas}
            sevaOpportunitiesPaymentHistory={paymentHistory}
          />
        </div>
      </div>
    );
  }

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

      {/* Search Input */}
      {sevasData && (
        <div className="w-full max-w-2xl mb-12" data-aos="fade-up" data-aos-duration="800">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for puja services..."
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
          {/* Special Pujas Section */}
          {(() => {
            const { other } = filterPoojasByTitle(sevasData.sevas);
            const filteredOther = filterSevasBySearch(other);
            if (filteredOther.length > 0) {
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
                    eventSevas={filteredOther}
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
            const filteredRecurring = filterSevasBySearch(recurring);
            if (filteredRecurring.length > 0) {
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
                    eventSevas={filteredRecurring}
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
            const filteredHavan = filterSevasBySearch(havan);
            if (filteredHavan.length > 0) {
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
                    eventSevas={filteredHavan}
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
            const filteredAbhishek = filterSevasBySearch(abhishek);
            if (filteredAbhishek.length > 0) {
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
                    eventSevas={filteredAbhishek}
                    sevaOpportunitiesPaymentHistory={paymentHistory}
                  />
                </div>
              );
            }
            return null;
          })()}

          {/* Shraddh/Tarpan Pooja Section */}
          {(() => {
            const { nakshatra } = filterPoojasByTitle(sevasData.sevas);
            const filteredNakshatra = filterSevasBySearch(nakshatra);
            if (filteredNakshatra.length > 0) {
              return (
                <div className="w-full max-w-7xl mb-16">
                  <h3
                    className="text-center font-marcellus text-3xl font-bold text-primary mb-8"
                    data-aos="fade-up"
                    data-aos-duration="800"
                  >
                    Shraddh/Tarpan Pooja
                  </h3>
                  <SevaOpportunities
                    slug="puja-services"
                    eventSevas={filteredNakshatra}
                    sevaOpportunitiesPaymentHistory={paymentHistory}
                  />
                </div>
              );
            }
            return null;
          })()}

          {/* No Results Message */}
          {searchQuery &&
            (() => {
              const allFilteredSevas = [
                ...filterSevasBySearch(filterPoojasByTitle(sevasData.sevas).other),
                ...filterSevasBySearch(filterRecurringPoojas(sevasData.sevas).recurring),
                ...filterSevasBySearch(filterPoojasByTitle(sevasData.sevas).havan),
                ...filterSevasBySearch(filterPoojasByTitle(sevasData.sevas).abhishek),
                ...filterSevasBySearch(filterPoojasByTitle(sevasData.sevas).nakshatra),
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
                    <h3 className="text-xl font-semibold text-gray-600 mb-2">No puja services found</h3>
                    <p className="text-gray-500">
                      No puja services match your search for &ldquo;{searchQuery}&rdquo;. Try a different search term.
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
