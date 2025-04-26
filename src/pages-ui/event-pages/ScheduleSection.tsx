'use client';

import { useState } from 'react';

import { FaAngleDown, FaAngleUp, FaClock } from 'react-icons/fa';

import { motion } from 'framer-motion';

import { format, parseISO } from 'date-fns';

import { EventData } from '@/types/event';

export default function ScheduleSection({ eventData }: { eventData: EventData }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // If no LTProgramSchedule, don't render anything
  if (!eventData.LTProgramSchedule || eventData.LTProgramSchedule.length === 0) {
    return null;
  }

  // Create schedule items by time slots
  const timeSlots: { time: string; events: string[] }[] = [];
  let dateString = '';

  try {
    // Get the first day
    const day = eventData.LTProgramSchedule[0];

    // Format the date (e.g., "April 29, Tuesday")
    try {
      const date = parseISO(day.StartDate);
      dateString = format(date, 'MMMM d, EEEE');
    } catch (e) {
      console.error('Error formatting date:', e);
      dateString = 'Event Day';
    }

    // Process each SubEventsSchedule
    const eventsByTime: Record<string, string[]> = {};

    for (const schedule of day.SubEventsSchedules || []) {
      if (schedule && schedule.SubEvents) {
        for (const event of schedule.SubEvents) {
          let timeString = '';
          try {
            const startTime = format(parseISO(event.StartTime), 'h:mm a');
            if (event.EndTime) {
              const endTime = format(parseISO(event.EndTime), 'h:mm a');
              timeString = `${startTime} - ${endTime}`;
            } else {
              timeString = startTime;
            }

            // Group events by time slot
            if (!eventsByTime[timeString]) {
              eventsByTime[timeString] = [];
            }

            eventsByTime[timeString].push(event.Name);
          } catch (e) {
            console.error('Error formatting time:', e);
          }
        }
      }
    }

    // Convert to array and sort by time
    Object.keys(eventsByTime).forEach((timeSlot) => {
      timeSlots.push({
        time: timeSlot,
        events: eventsByTime[timeSlot],
      });
    });

    // Sort time slots
    timeSlots.sort((a, b) => {
      return a.time.localeCompare(b.time);
    });
  } catch (error) {
    console.error('Error processing schedule data:', error);
  }

  // If no events found, don't render anything
  if (timeSlots.length === 0) {
    return null;
  }

  return (
    <section className="py-12 bg-primaryLight text-black px-4" id="schedule">
      <h2 className="mb-12 text-center font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight">
        {eventData.EventTitle} <span className="text-primary md:text-primary underline italic">Schedule</span>
      </h2>

      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start gap-6">
        <div className="w-full lg:w-1/2">
          <h3 className="text-xl md:text-2xl font-semibold mb-4 text-center text-primary">{dateString}</h3>
          <div className="space-y-4">
            {timeSlots.map((slot, index) => (
              <div key={index} className="bg-white shadow-md rounded-2xl overflow-hidden">
                <div
                  className="flex justify-between items-center p-4 cursor-pointer transition-all duration-300 hover:bg-gray-100"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="text-lg md:text-xl font-semibold flex items-center gap-4">
                    <FaClock /> {slot.time}
                  </span>
                  {openIndex === index ? <FaAngleUp /> : <FaAngleDown />}
                </div>
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: openIndex === index ? 'auto' : 0,
                    opacity: openIndex === index ? 1 : 0,
                  }}
                  transition={{ duration: 0.4, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="p-4 bg-white text-start space-y-2">
                    {slot.events.map((event, i) => (
                      <p key={i} className="text-primaryDark font-medium text-md md:text-lg font-sans">
                        {event}
                      </p>
                    ))}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <img
            src={process.env.NEXT_PUBLIC_IMAGE_URL + '/images/description-section-1.jpg'}
            alt="Event Celebration"
            className="rounded-[50px] shadow-lg w-full sm:w-96"
          />
        </div>
      </div>
    </section>
  );
}
