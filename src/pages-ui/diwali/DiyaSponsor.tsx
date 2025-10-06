'use client';

import { useMemo, useState, useEffect } from 'react';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import qs from 'qs';

import { api } from '../../api/axios';
import { SevaOpportunitiesPaymentHistory } from './../../utils/helpers';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

interface EventData {
  attributes: {
    uuid: string;
    LiveStreams: {
      data: {
        attributes: {
          EventSevas: Array<{ id: number }>;
        };
      };
    };
  };
}

interface DiyaSponsorProps {
  onSponsorClick?: () => void;
}

export default function DiyaSponsor({ onSponsorClick }: DiyaSponsorProps) {
  // Initialize with sample data directly
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>([
    {
      sevaOpportunity: 'Offer a Diya ($1/diya)',
      sevaSponsors: ['Aditi Mantri'],
    },
  ]);

  // Fetch payment history from the API
  useEffect(() => {
    const fetchEventData = async () => {
      const query = {
        filters: {
          EventURLSlug: {
            $eq: 'diwali',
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
        const liveStream = data[0]?.attributes?.LiveStreams?.data?.attributes;

        if (!liveStream || !liveStream.EventSevas) {
          return;
        }

        const sevas = liveStream.EventSevas;

        await fetchPaymentHistory(sevas.map(({ id }) => id));
      } catch (error) {
        console.error('Error fetching event data:', error);
        setPaymentHistory([]);
      }
    };

    const fetchPaymentHistory = async (ids: number[]): Promise<void> => {
      try {
        const response = await api.post<SevaOpportunitiesPaymentHistory[]>('/seva-opportunities/payment-history', {
          sevaIds: ids,
        });

        if (response.data && response.data.length > 0) {
          setPaymentHistory(response.data);
        }
      } catch (error) {
        console.error('Error fetching payment history:', error);
      }
    };

    void fetchEventData();
  }, []);

  // Calculate total diyas sponsored from payment history
  const totalDiyasSponsored = useMemo(() => {
    if (!paymentHistory || paymentHistory.length === 0) {
      return 0;
    }

    let total = 0;
    paymentHistory.forEach((payment) => {
      if (payment.sevaOpportunity?.toLowerCase().includes('diya')) {
        // Count each sponsor name as 1 diya
        total += payment.sevaSponsors.length;
      }
    });

    return total;
  }, [paymentHistory]);

  const handleSponsorClick = () => {
    if (onSponsorClick) {
      onSponsorClick();
    } else {
      // Create URL with diya seva parameter
      const url = new URL(window.location.href);
      url.searchParams.set('seva', 'offer a diya');
      url.hash = 'seva';

      // Navigate to the seva section with parameters
      window.location.href = url.toString();
    }
  };

  return (
    <div className="py-8 bg-gradient-to-br from-primaryLight/10 via-gold/5 to-primaryDark/10" id="diya-sponsor">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 transform bg-gold sm:w-24 md:w-32"></div>
            <h2 className="mt-4 font-cinzel text-2xl font-bold text-primaryDark md:text-3xl">11,111 Diya Initiative</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-gray-600">Light up Diwali with divine blessings</p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Left Side - Diya Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative text-center md:text-left md:col-span-1"
            >
              <img
                src={`${IMAGE_BASE_PATH}/diwali/diya-graphic.png`}
                alt="Sacred Diya"
                className="w-full max-w-xs mx-auto md:mx-0 drop-shadow-lg"
              />
              <div className="absolute -top-1 -right-1 bg-gold text-primaryDark rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold">
                11K
              </div>
            </motion.div>

            {/* Right Side - Progress Bar and Button */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 md:col-span-2"
            >
              {/* Progress Bar with Diya Theme */}
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gold/20">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-cinzel text-lg font-semibold text-primaryDark">Progress</span>
                  <span className="font-cinzel text-lg font-semibold text-gold">
                    {totalDiyasSponsored.toLocaleString()} / 11,111
                  </span>
                </div>
                <div className="relative w-full bg-gray-200 rounded-full h-5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-gold to-primaryDark h-5 rounded-full transition-all duration-1000 ease-out relative"
                    style={{ width: `${Math.min((totalDiyasSponsored / 11111) * 100, 100)}%` }}
                  >
                    {/* Diya icons on progress bar */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex space-x-1 opacity-30">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 mt-3 text-sm font-satoshi-medium">
                  {totalDiyasSponsored > 0 ? `${totalDiyasSponsored} diyas sponsored` : 'Join the sacred initiative'}
                </p>
              </div>

              {/* Sponsor Button */}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                onClick={handleSponsorClick}
                className="w-full bg-gold text-white font-cinzel font-semibold py-3 px-10 rounded-xl hover:from-gold/90 hover:to-primaryDark/90 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-lg"
              >
                <div className="flex items-center justify-center space-x-2">
                  <Heart className="w-5 h-5" />
                  <span>Sponsor Diyas</span>
                </div>
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
