'use client';

import { useState, useEffect } from 'react';
import { FaClock, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { AnimatePresence, motion } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import { EventData } from '@/types/event';
import qs from 'qs';

interface LiveStreamScheduleItem {
  id: number;
  Date: string;
  StartTime: string;
  EndTIme?: string; // Note: API uses "EndTIme" not "EndTime"
  TimeZone?: string;
  Details?: string;
  Venue?: {
    city?: string;
    address?: string;
    country?: {
      name?: string;
      shortName?: string;
    };
    latitude?: number;
    longitude?: number;
  };
}

// Enhanced EventData interface that can include liveStreamSchedule from parent
interface EnhancedEventData extends EventData {
  liveStreamSchedule?: LiveStreamScheduleItem[];
}

export default function ScheduleSection({ eventData }: { eventData: EnhancedEventData }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isMobile, setIsMobile] = useState(false);
  const [liveStreamSchedule, setLiveStreamSchedule] = useState<LiveStreamScheduleItem[] | null>(
    eventData.liveStreamSchedule || null,
  );
  const [isLoading, setIsLoading] = useState(!eventData.liveStreamSchedule);
  const [error, setError] = useState<Error | null>(null);

  // Fetch livestream schedule data only if not already provided
  useEffect(() => {
    // If we already have the data from props, no need to fetch
    if (eventData.liveStreamSchedule) {
      setLiveStreamSchedule(eventData.liveStreamSchedule);
      setIsLoading(false);
      return;
    }

    const fetchLiveStreamData = async () => {
      try {
        // Create the query object based on EventURLSlug
        const query = {
          filters: {
            EventURLSlug: {
              $eq: eventData.EventURLSlug || '',
            },
          },
          fields: ['uuid', 'LiveStreams'],
          populate: {
            LiveStreams: {
              populate: {
                Schedule: {
                  populate: '*',
                },
              },
            },
          },
        };

        // Make the API request
        const response = await fetch(
          process.env.NEXT_PUBLIC_STRAPI_URL + '/appevents?' + qs.stringify(query, { encodeValuesOnly: true }),
        );

        const responseData = await response.json();
        const liveStream = responseData.data?.[0]?.attributes?.LiveStreams?.data?.attributes;

        // Set the livestream schedule if available
        if (liveStream && liveStream.Schedule && liveStream.Schedule.length > 0) {
          setLiveStreamSchedule(liveStream.Schedule);
        }
      } catch (error) {
        console.error('Error fetching livestream data:', error);
        setError(error instanceof Error ? error : new Error('Failed to fetch livestream data'));
      } finally {
        setIsLoading(false);
      }
    };

    // Only fetch if we have an EventURLSlug and don't already have the data
    if (eventData.EventURLSlug && !eventData.liveStreamSchedule) {
      fetchLiveStreamData();
    } else {
      setIsLoading(false);
    }
  }, [eventData.EventURLSlug, eventData.liveStreamSchedule]);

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

  // Process data for rendering
  const processScheduleData = () => {
    // If livestream schedule is available and has 3 or more slots, use it
    if (liveStreamSchedule && liveStreamSchedule.length >= 3) {
      return processLiveStreamSchedule();
    }

    // For simplified design, we don't need the LTProgramSchedule
    // Just use venue and date/time information from the eventData
    const timeSlots: { time: string; events: string[]; date: string }[] = [];
    // Fix: Provide default value for dateString
    let dateString: string = eventData.EventTitle || 'Event'; // Add default value
    let eventVenue = eventData.Venue?.address || '';

    // Format the date and time from eventData
    let formattedDate = '';
    let formattedTime = '';
    const timezone = eventData?.TimeZone || 'CST';

    if (eventData?.StartTime) {
      try {
        const startDate = parseISO(eventData.StartTime);
        formattedDate = format(startDate, 'MMMM d, yyyy');

        if (eventData.EndTime) {
          const startTime = format(startDate, 'h:mm a');
          const endDate = parseISO(eventData.EndTime);
          const endTime = format(endDate, 'h:mm a');
          formattedTime = `${startTime} - ${endTime} ${timezone}`;
        } else {
          formattedTime = `${format(startDate, 'h:mm a')} ${timezone}`;
        }

        // Create a single time slot with the event title
        timeSlots.push({
          time: formattedTime,
          events: [eventData.EventTitle || 'Event'], // Add default value
          date: formattedDate,
        });
      } catch (error) {
        console.error('Error formatting date/time:', error);
      }
    }

    return { timeSlots, dateString, eventVenue };
  };

  // Process livestream schedule data
  const processLiveStreamSchedule = () => {
    const timeSlots: { time: string; events: string[]; date: string }[] = [];
    // Fix: Initialize with empty string
    let dateString: string = '';
    let eventVenue = '';

    try {
      // Format the date if we have it
      if (liveStreamSchedule && liveStreamSchedule.length > 0) {
        const firstSlot = liveStreamSchedule[0];

        // Extract venue information if available
        if (firstSlot.Venue) {
          eventVenue = firstSlot.Venue.address || '';
        } else {
          eventVenue = eventData.Venue?.address || '';
        }

        // Fix: Provide default value for dateString
        // Display the upcoming events text in the dateString
        dateString = eventData.EventTitle || 'Event'; // Add default value

        // Process each schedule item with date
        liveStreamSchedule.forEach((slot) => {
          if (slot.StartTime && slot.Date) {
            let timeString = '';
            let slotDateString = ''; // Renamed to avoid conflict

            try {
              // Format date
              const date = parseISO(slot.Date);
              slotDateString = format(date, 'MMMM d, yyyy');

              // For StartTime in format HH:MM:SS, we need to combine with the date
              const fullStartTime = `${slot.Date}T${slot.StartTime}`;
              const startTime = parseISO(fullStartTime);
              const formattedStartTime = format(startTime, 'h:mm a');

              if (slot.EndTIme) {
                // Note: the field is "EndTIme" not "EndTime" in the API
                const fullEndTime = `${slot.Date}T${slot.EndTIme}`;
                const endTime = parseISO(fullEndTime);
                const formattedEndTime = format(endTime, 'h:mm a');
                timeString = `${formattedStartTime} - ${formattedEndTime} ${slot.TimeZone || 'CST'}`;
              } else {
                timeString = `${formattedStartTime} ${slot.TimeZone || 'CST'}`;
              }

              // Add to time slots with event details from the Details field
              let eventTitle = '';
              if (slot.Details) {
                // Try to extract just the first item from the HTML list if possible
                const match = slot.Details.match(/<li>(.*?)<\/li>/);
                eventTitle = match ? match[1] : 'Event';
              } else {
                eventTitle = 'Event Details';
              }

              timeSlots.push({
                time: timeString,
                events: [eventTitle],
                date: slotDateString,
              });
            } catch (e) {
              console.error('Error formatting time:', e);
            }
          }
        });
      }

      // Sort time slots by date
      timeSlots.sort((a, b) => {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      });
    } catch (error) {
      console.error('Error processing livestream schedule data:', error);
    }

    return { timeSlots, dateString, eventVenue };
  };

  // Process LTProgramSchedule data (original logic)
  const processLTProgramSchedule = () => {
    const timeSlots: { time: string; events: string[] }[] = [];
    // Fix: Initialize with empty string
    let dateString: string = '';
    let eventVenue = '';

    // If no LTProgramSchedule, return empty data
    if (!eventData.LTProgramSchedule || eventData.LTProgramSchedule.length === 0) {
      return { timeSlots, dateString, eventVenue };
    }

    try {
      // Get the first day
      const day = eventData.LTProgramSchedule[0];

      // Extract venue if available
      eventVenue = day.Location || '';

      // Format the date (e.g., "April 29, Tuesday CST")
      try {
        const date = parseISO(day.StartDate);
        // Display the date directly with CST label
        dateString = format(date, 'MMMM d, EEEE') + ' CST';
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
              // Format times directly without conversion
              const startTime = parseISO(event.StartTime);
              const formattedStartTime = format(startTime, 'h:mm a');

              if (event.EndTime) {
                const endTime = parseISO(event.EndTime);
                const formattedEndTime = format(endTime, 'h:mm a');
                timeString = `${formattedStartTime} - ${formattedEndTime} CST`;
              } else {
                timeString = `${formattedStartTime} CST`;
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

    return { timeSlots, dateString, eventVenue };
  };

  // Process the appropriate schedule data
  const { timeSlots, dateString, eventVenue } = processScheduleData();

  // If still loading, show a loading state
  if (isLoading) {
    return (
      <section className="py-8 bg-white50 text-black px-4 sm:px-6" id="schedule">
        <div className="max-w-6xl mx-auto text-center">
          <p>Loading schedule...</p>
        </div>
      </section>
    );
  }

  // If no events found, don't render anything
  if (timeSlots.length === 0) {
    return null;
  }

  // Check if we should use the simplified design (2 or fewer time slots)
  // Use simplified design if we have livestream with fewer than 3 slots or using eventData directly
  const useSimplifiedDesign = timeSlots.length <= 2;

  // Render the alternative design for 2 or fewer time slots
  if (useSimplifiedDesign) {
    return (
      <section className="py-8 bg-white50 text-black px-4 sm:px-6" id="schedule">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-stretch">
            {/* Mobile-friendly schedule content */}
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="h-full flex flex-col"
              >
                <div className="mb-6 text-center md:text-left">
                  <h2 className="font-[Marcellus] text-[32px] md:text-[40px] lg:text-[45px] leading-tight">
                    {(() => {
                      try {
                        // Get date from appropriate source
                        let date;

                        if (liveStreamSchedule && liveStreamSchedule.length > 0 && liveStreamSchedule[0].Date) {
                          date = parseISO(liveStreamSchedule[0].Date);
                        } else if (eventData.StartTime) {
                          date = parseISO(eventData.StartTime);
                        }

                        if (date) {
                          const day = parseInt(format(date, 'd'));
                          const month = format(date, 'MMMM');
                          const weekday = format(date, 'EEEE').toUpperCase();

                          // Get correct ordinal suffix
                          let suffix = 'th';
                          if (day % 10 === 1 && day !== 11) suffix = 'st';
                          if (day % 10 === 2 && day !== 12) suffix = 'nd';
                          if (day % 10 === 3 && day !== 13) suffix = 'rd';

                          return (
                            <>
                              <span className="text-primary">
                                {month} {day}
                                <sup>{suffix}</sup> - {weekday}
                              </span>{' '}
                              <br />
                              Schedule
                            </>
                          );
                        } else {
                          return 'Event Schedule';
                        }
                      } catch (e) {
                        console.error('Error formatting date with ordinal:', e);
                        return 'Event Day';
                      }
                    })()}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 md:mb-auto">
                  {timeSlots.map((slot, index) => (
                    <div
                      key={index}
                      className="bg-primaryLight p-4 sm:p-6 rounded-lg flex flex-col justify-between min-h-[180px]"
                    >
                      <div>
                        <h5 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-primary mb-2 sm:mb-3">
                          Time
                        </h5>
                        <p className="text-base sm:text-lg font-medium">{slot.time}</p>
                        <div className="mt-2 sm:mt-3 space-y-1">
                          {slot.events.map((event, i) => (
                            <p key={i} className="text-md sm:text-base text-primaryDark">
                              {event}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="bg-primaryLight p-4 sm:p-6 rounded-lg flex flex-col justify-between min-h-[140px] sm:min-h-[180px]">
                    <div>
                      <h5 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-primary mb-2 sm:mb-3">
                        Venue
                      </h5>
                      <a
                        href={
                          eventData.Venue?.latitude && eventData.Venue?.longitude
                            ? `https://www.google.com/maps?q=${eventData.Venue.latitude},${eventData.Venue.longitude}`
                            : 'https://goo.gl/maps/WyM6GqFJLcZ7sG6f7'
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-md sm:text-lg text-primaryDark hover:text-primary underline transition-colors flex items-start break-words"
                      >
                        <FaMapMarkerAlt className="mr-2 mt-1 flex-shrink-0" />
                        <span>{eventVenue || '1450 North Watters Road, Allen, TX'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Mobile-friendly image */}
            <div className="w-full md:w-1/2 mb-6 md:mb-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-[50px] overflow-hidden shadow-xl h-64 sm:h-80 md:h-full transform transition-all duration-700 ease-out hover:scale-105"
              >
                <img
                  src={process.env.NEXT_PUBLIC_IMAGE_URL + '/images/registration.jpg'}
                  alt="Event Celebration"
                  className="w-full h-96 object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Original design for more than 2 time slots - Webflow inspired design
  return (
    <section className="py-16 bg-white text-black" id="schedule">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Clean, modern header */}
        <div className="mb-16 text-center">
          <span className="text-sm uppercase tracking-widest text-primary font-medium block mb-3">Event Schedule</span>
          <h2 className="font-[Marcellus] text-[38px] md:text-[48px] leading-tight text-gray-900 mb-5">{dateString}</h2>
          <div className="w-24 h-0.5 border-t-2 border-primary mx-auto"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-20">
          {/* Left column - Modern Image */}
          <div className="w-full lg:w-5/12">
            <div className="relative mb-10">
              <div className="aspect-[3/4] overflow-hidden rounded-[50px]">
                <img
                  src={process.env.NEXT_PUBLIC_IMAGE_URL + '/images/registration.jpg'}
                  alt="Event Celebration"
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-700"
                />
              </div>
            </div>

            {/* Venue card with clean design */}
            <div className="bg-gray-50 rounded-[50px] p-8 lg:p-6 border border-dashed border-gray-200">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt className="text-primary" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Venue</h3>
                  <p className="text-gray-600 text-base mb-4">{eventVenue || '1450 North Watters Road, Allen, TX'}</p>
                  <a
                    href={
                      eventData.Venue?.latitude && eventData.Venue?.longitude
                        ? `https://www.google.com/maps?q=${eventData.Venue.latitude},${eventData.Venue.longitude}`
                        : 'https://goo.gl/maps/WyM6GqFJLcZ7sG6f7'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:text-primary/80 transition-colors"
                  >
                    View on Map
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M7 17L17 7M17 7H7M17 7V17"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - Clean schedule design */}
          <div className="w-full lg:w-7/12">
            <div className="space-y-4">
              {timeSlots.map((slot, index) => (
                <div
                  key={index}
                  className="border border-dashed border-gray-200 rounded-[50px] overflow-hidden bg-white transition-all hover:border-primary/30 hover:shadow-sm"
                >
                  <div
                    className="flex items-center justify-between p-6 cursor-pointer"
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    aria-expanded={openIndex === index}
                    aria-controls={`schedule-content-${index}`}
                  >
                    <div className="flex items-center gap-5">
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex flex-col items-center justify-center">
                          <span className="text-md text-primary uppercase font-bold">
                            {(() => {
                              try {
                                const date = new Date(slot.date);
                                return format(date, 'MMM');
                              } catch (e) {
                                return 'DATE';
                              }
                            })()}
                          </span>
                          <span className="text-2xl font-bold text-gray-900">
                            {(() => {
                              try {
                                const date = new Date(slot.date);
                                return format(date, 'd');
                              } catch (e) {
                                return '--';
                              }
                            })()}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-gray-600 text-md font-bold">
                          <FaClock size={14} />
                          <span>{slot.time}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                        openIndex === index ? 'bg-primary text-white rotate-180' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M6 9L12 15L18 9"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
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
                        <div className="p-6 pt-0 border-t border-gray-100">
                          <div className="pl-20">
                            <div className="prose max-w-none text-gray-700">
                              {slot.events.length > 1 ? (
                                <ul className="space-y-2 list-disc pl-4">
                                  {slot.events.map((event, i) => (
                                    <li key={i}>{event}</li>
                                  ))}
                                </ul>
                              ) : (
                                <p>
                                  Join us for this special event at Radha Krishna Temple of Dallas. We look forward to
                                  your participation.
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <div className="inline-block border border-dashed border-gray-200 rounded-[30px] px-8 py-6">
                <p className="text-gray-600 mb-0">
                  We look forward to seeing you at our upcoming events. Join us for a spiritually enriching experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
