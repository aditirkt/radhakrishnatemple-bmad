'use client';

import { useState, useEffect } from 'react';

import { FaClock, FaCalendarAlt } from 'react-icons/fa';

import { AnimatePresence, motion } from 'framer-motion';

import { format, parseISO, addHours } from 'date-fns';

import { EventData } from '@/types/event';

export default function ScheduleSection({ eventData }: { eventData: EventData }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile viewport on component mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Set initial value
    checkMobile();

    // Add event listener for resize
    window.addEventListener('resize', checkMobile);

    // Clean up
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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

    // Format the date (e.g., "April 29, Tuesday CST")
    try {
      const date = parseISO(day.StartDate);
      // Adjust for CST timezone (UTC - 6 hours)
      // We'll use a simple approach with addHours from date-fns
      // This is simplified and doesn't handle DST - use a proper timezone library in production
      const cstDate = addHours(date, -6); // Assuming UTC to CST conversion
      dateString = format(cstDate, 'MMMM d, EEEE') + ' CST';
    } catch (e) {
      console.error('Error formatting date:', e);
      dateString = 'Event Day CST';
    }

    // Process each SubEventsSchedule
    const eventsByTime: Record<string, string[]> = {};

    for (const schedule of day.SubEventsSchedules || []) {
      if (schedule && schedule.SubEvents) {
        for (const event of schedule.SubEvents) {
          let timeString = '';
          try {
            // Convert times to CST (UTC - 6 hours)
            const startTimeUTC = parseISO(event.StartTime);
            const startTimeCST = addHours(startTimeUTC, -6); // Simple UTC to CST conversion
            const startTime = format(startTimeCST, 'h:mm a');

            if (event.EndTime) {
              const endTimeUTC = parseISO(event.EndTime);
              const endTimeCST = addHours(endTimeUTC, -6); // Simple UTC to CST conversion
              const endTime = format(endTimeCST, 'h:mm a');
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

    // Sort time slots by time
    timeSlots.sort((a, b) => {
      // Convert time to 24-hour format for proper sorting
      const getTimeValue = (time: string) => {
        const [timeRange] = time.split(' - ');
        const [hours, minutes] = timeRange.split(':');
        let hour = parseInt(hours);
        const isPM = timeRange.toLowerCase().includes('pm');

        if (isPM && hour !== 12) {
          hour += 12;
        } else if (!isPM && hour === 12) {
          hour = 0;
        }

        return hour * 60 + parseInt(minutes);
      };

      return getTimeValue(a.time) - getTimeValue(b.time);
    });
  } catch (error) {
    console.error('Error processing schedule data:', error);
  }

  // If no events found, don't render anything
  if (timeSlots.length === 0) {
    return null;
  }

  return (
    <section className="py-12 bg-gradient-to-b from-primaryLight to-white text-black px-4 sm:px-6" id="schedule">
      <div className="max-w-6xl mx-auto">
        <h2 className="mb-8 text-center font-[Marcellus] text-3xl md:text-4xl lg:text-5xl leading-tight">
          {eventData.EventTitle}{' '}
          <span className="text-primary relative italic">
            Schedule
            <span className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full"></span>
          </span>
        </h2>

        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full shadow-md">
            <FaCalendarAlt size={isMobile ? 16 : 20} />
            <span className="text-lg md:text-xl font-medium">{dateString}</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12">
          <div className="w-full lg:w-3/5 order-2 lg:order-1">
            <div className="space-y-4">
              {timeSlots.map((slot, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  className="bg-white shadow-lg rounded-2xl overflow-hidden border-l-4 border-primary"
                >
                  <div
                    className="flex justify-between items-center p-4 cursor-pointer transition-all duration-300 hover:bg-gray-50"
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    aria-expanded={openIndex === index}
                    aria-controls={`schedule-content-${index}`}
                  >
                    <span className="text-lg md:text-xl font-semibold flex items-center gap-3 text-primaryDark">
                      <FaClock className="text-primaryLight" size={isMobile ? 16 : 20} />
                      {slot.time} <span className="text-xs font-normal text-gray-500 ml-1">(CST)</span>
                    </span>
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </motion.div>
                  </div>
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        id={`schedule-content-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 bg-gray-50 border-t border-gray-100 space-y-3">
                          {slot.events.map((event, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.1, duration: 0.3 }}
                              className="flex items-start gap-3"
                            >
                              <p className="text-primaryDark font-medium text-md md:text-lg">{event}</p>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="w-full sm:w-4/5 md:w-3/4 lg:w-2/5 order-1 lg:order-2 mb-8 lg:mb-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative rounded-[50px] overflow-hidden shadow-xl"
            >
              <img
                src={process.env.NEXT_PUBLIC_IMAGE_URL + '/images/registration.jpg'}
                alt="Event Celebration"
                className="w-full h-full object-cover aspect-[3/4]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
