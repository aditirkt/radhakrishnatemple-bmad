'use client';

import { useEffect, useState } from 'react';

import React from 'react';

import qs from 'qs';

import { SevaOpportunitiesPaymentHistory } from './../../utils/helpers';

import { SevaOpportunities } from './../donation-page/sevas-donations/seva-opportunities';

import { EventData, Seva, ScheduleItem } from './../donation-page/sevas-donations/types';

import { api } from './../donation-page/sevas-donations/api/axios';

type SevasData = {
  uuid: string;
  sevas: Seva[];
};

// Extended Seva type with date information for daily schedule sevas
type SevaWithDate = Seva & {
  date?: string;
  scheduleTitle?: string;
  formattedDate?: string;
};

export default function Sponsorship() {
  const [sevasData, setSevasData] = useState<SevasData | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<SevaOpportunitiesPaymentHistory[]>([]);

  const getCurrentDateString = (): string => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const formatDate = (dateString: string): string => {
    // Parse the date string directly to avoid timezone issues
    const [year, month, day] = dateString.split('-').map(Number);
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${day} ${monthNames[month - 1]}, ${year}`;
  };

  const getRelevantScheduleSevas = (schedule: ScheduleItem[]): SevaWithDate[] => {
    if (!schedule || schedule.length === 0) return [];

    const currentDate = getCurrentDateString();

    // Sort schedule by date to ensure chronological order
    const sortedSchedule = [...schedule].sort((a, b) => new Date(a.Date).getTime() - new Date(b.Date).getTime());

    // Find the first day of the event
    const firstDay = sortedSchedule[0]?.Date;

    // Check if the event is in the future (first day is after current date)
    const isEventInFuture = firstDay && new Date(firstDay) > new Date(currentDate);

    console.log('Debug - Current Date:', currentDate);
    console.log('Debug - First Day:', firstDay);
    console.log('Debug - Is Event In Future:', isEventInFuture);
    console.log(
      'Debug - All Schedule Dates:',
      sortedSchedule.map((item) => item.Date),
    );

    let targetDate: string;

    if (isEventInFuture) {
      // If event is in future, show first day
      targetDate = firstDay;
      console.log('Debug - Using First Day (Future Event):', targetDate);
    } else {
      // If event is ongoing or past, find the most recent day that exists in schedule
      // or the current day if it exists in schedule
      const currentDateInSchedule = sortedSchedule.find((item) => item.Date === currentDate);
      if (currentDateInSchedule) {
        targetDate = currentDate;
        console.log('Debug - Using Current Date (Found in Schedule):', targetDate);
      } else {
        // Find the most recent past date in the schedule
        const pastDates = sortedSchedule.filter((item) => new Date(item.Date) <= new Date(currentDate));
        if (pastDates.length > 0) {
          targetDate = pastDates[pastDates.length - 1].Date;
          console.log('Debug - Using Most Recent Past Date:', targetDate);
        } else {
          // If no past dates, use the first day
          targetDate = firstDay;
          console.log('Debug - Using First Day (No Past Dates):', targetDate);
        }
      }
    }

    // Find schedule items for the target date
    const relevantScheduleItems = sortedSchedule.filter((item) => item.Date === targetDate);
    console.log('Debug - Relevant Schedule Items for Date:', targetDate, relevantScheduleItems.length);

    // Extract sevas from relevant schedule items
    return relevantScheduleItems.flatMap((scheduleItem: ScheduleItem) => {
      return scheduleItem.Sevas.map((seva: Seva) => ({
        ...seva,
        date: scheduleItem.Date,
        scheduleTitle: scheduleItem.Details.replace(/<[^>]*>/g, '').trim(), // Remove HTML tags
        formattedDate: formatDate(scheduleItem.Date),
      }));
    });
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
      const response = await fetch(
        process.env.NEXT_PUBLIC_STRAPI_URL + '/appevents?' + qs.stringify(query, { encodeValuesOnly: true }),
      );

      const { data } = (await response.json()) as { data: EventData[] };

      const uuid = data[0]?.attributes.uuid;
      const liveStream = data[0]?.attributes?.LiveStreams?.data?.attributes;
      const mainSevas = liveStream.EventSevas;
      const schedule = liveStream.Schedule || [];

      // Get only relevant daily schedule sevas (current day or first day if future event)
      const scheduleSevas = getRelevantScheduleSevas(schedule);

      // Combine sevas with daily sevas first, then normal sevas
      const allSevas = [...scheduleSevas, ...mainSevas];

      // Get all seva IDs for payment history
      const allSevaIds = allSevas.map(({ id }) => id);

      await fetchPaymentHistory(allSevaIds);

      setSevasData({ uuid, sevas: allSevas });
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
          sevaOpportunitiesPaymentHistory={paymentHistory.filter((payment) => {
            // Find the corresponding seva to check its price
            const correspondingSeva = sevasData.sevas.find(
              (seva) => seva.Title?.trim().toLowerCase() === payment.sevaOpportunity?.trim().toLowerCase(),
            );
            return correspondingSeva;
          })}
        />
      ) : null}
    </div>
  );
}
