'use client';

import React, { useState, useEffect } from 'react';

import qs from 'qs';

import { FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import { AnimatePresence, motion } from 'framer-motion';

import { format, parseISO } from 'date-fns';

import { EventData, LiveStreamScheduleItem } from '@/types/event';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

// Enhanced EventData interface that includes Details property
interface EnhancedEventData extends EventData {
  Details?: string;
  recurringEvents?: RecurringEvent[];
}

// Interface for LiveStream API response data
interface LiveStreamData {
  Schedule: LiveStreamScheduleItem[];
  Description?: string;
}

interface RecurringEvent {
  Date: string;
  StartTime: string;
  EndTime: string;
  Title: string;
}

interface ScheduleSectionProps {
  eventData: EnhancedEventData;
}

const ScheduleSection: React.FC<ScheduleSectionProps> = ({ eventData }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [liveStreamSchedule, setLiveStreamSchedule] = useState<LiveStreamScheduleItem[] | null>(
    eventData.liveStreamSchedule || null,
  );
  const [isLoading, setIsLoading] = useState(!eventData.liveStreamSchedule);
  const [eventDescription, setEventDescription] = useState<string | undefined>(eventData.Details);

  const handleRegisterClick = (date: string) => {
    const selectElement = document.getElementById('selectedDate') as HTMLSelectElement;
    const registrationSection = document.getElementById('register');
    if (selectElement && date) {
      selectElement.value = date;
      // Create and dispatch a change event
      const event = new Event('change', { bubbles: true });
      selectElement.dispatchEvent(event);
      registrationSection?.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
          fields: ['LiveStreams'],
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
          `${process.env.NEXT_PUBLIC_STRAPI_URL}/appevents?${qs.stringify(query, { encodeValuesOnly: true })}`,
        );

        const responseData = await response.json();
        const liveStream = responseData.data?.[0]?.attributes?.LiveStreams?.data?.attributes as LiveStreamData;

        // Set the livestream schedule if available
        if (liveStream && liveStream.Schedule && liveStream.Schedule.length > 0) {
          setLiveStreamSchedule(liveStream.Schedule as LiveStreamScheduleItem[]);

          // Set the event description from LiveStreams.Description if available
          if (liveStream.Description && !eventDescription) {
            setEventDescription(liveStream.Description as string);
          }
        }
      } catch (error) {
        console.error('Error fetching livestream data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    // Only fetch if we have an EventURLSlug and don't already have the data
    if (eventData.EventURLSlug && !eventData.liveStreamSchedule) {
      void fetchLiveStreamData();
    } else {
      setIsLoading(false);
    }
  }, [eventData.EventURLSlug, eventData.liveStreamSchedule, eventDescription]);

  // Rest of your component stays the same...

  // Check for mobile viewport on component mount and resize
  useEffect(() => {
    const checkMobile = () => {
      // Use the result to avoid unused expression warning
      return window.innerWidth < 768;
    };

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
    const timeSlots: { time: string; events: string[]; date: string; details?: string }[] = [];
    // Fix: Provide default value for dateString
    const dateString: string = eventData.EventTitle || 'Event'; // Add default value
    const eventVenue = eventData.Venue?.address || '';

    // Format the date and time from eventData
    let formattedDate = '';
    let formattedTime = '';
    const timezone = eventData?.TimeZone || 'CST';

    if (eventData?.StartTime) {
      try {
        const startDate = parseISO(eventData.StartTime);
        // Check if the date is today or in the future
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Reset time to start of day
        const eventDate = new Date(startDate);
        eventDate.setHours(0, 0, 0, 0); // Reset time to start of day

        if (eventDate >= today) {
          formattedDate = format(startDate, 'MMMM d, yyyy');

          if (eventData.EndTime) {
            const startTime = format(startDate, 'h:mm a');
            const endDate = parseISO(eventData.EndTime);
            const endTime = format(endDate, 'h:mm a');
            formattedTime = `${startTime} - ${endTime} ${timezone}`;
          } else {
            formattedTime = `${format(startDate, 'h:mm a')} ${timezone}`;
          }

          // Create a single time slot with the event title and details
          timeSlots.push({
            time: formattedTime,
            events: [eventData.EventTitle || 'Event'], // Add default value
            date: formattedDate,
            details: eventDescription, // Add event description
          });
        }
      } catch (error) {
        console.error('Error formatting date/time:', error);
      }
    }

    return { timeSlots, dateString, eventVenue };
  };

  // Process livestream schedule data
  const processLiveStreamSchedule = () => {
    const timeSlots: { time: string; events: string[]; date: string; details?: string }[] = [];
    // Fix: Initialize with empty string
    const dateString: string = eventData.EventTitle || 'Event';
    const eventVenue = eventData.Venue?.address || '';

    try {
      // Format the date if we have it
      if (liveStreamSchedule && liveStreamSchedule.length > 0) {
        // Process each schedule item with date
        liveStreamSchedule.forEach((slot, index) => {
          if (slot.StartTime && slot.Date) {
            let timeString = '';
            let slotDateString = ''; // Renamed to avoid conflict

            try {
              // Format date
              const date = parseISO(slot.Date);
              // Check if the date is today or in the future
              const today = new Date();
              today.setHours(0, 0, 0, 0); // Reset time to start of day
              const eventDate = new Date(date);
              eventDate.setHours(0, 0, 0, 0); // Reset time to start of day

              if (eventDate >= today) {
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
                  details: slot.Details || (index === 0 ? eventDescription : undefined), // Use slot.Details or fallback to event description for the first slot
                });
              }
            } catch (error) {
              console.error('Error formatting time:', error);
            }
          }
        });
      }

      // Sort time slots by date
      timeSlots.sort((a, b) => {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      });

      // If we have a general event description and no details in the first slot, add it
      if (timeSlots.length > 0 && !timeSlots[0].details && eventDescription) {
        timeSlots[0].details = eventDescription;
      }
    } catch (error) {
      console.error('Error processing livestream schedule data:', error);
    }

    return { timeSlots, dateString, eventVenue };
  };

  // Process the appropriate schedule data
  const { timeSlots, dateString, eventVenue } = processScheduleData();

  // If still loading, show a loading state
  if (isLoading) {
    return (
      <section className="bg-white50 px-4 py-8 text-black sm:px-6" id="schedule">
        <div className="mx-auto max-w-6xl text-center">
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
  const useSimplifiedDesign = timeSlots.length <= 1;

  // Render the alternative design for 2 or fewer time slots
  if (useSimplifiedDesign) {
    return (
      <section className="bg-white50 px-4 py-8 text-black sm:px-6" id="schedule">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-stretch gap-6 md:flex-row md:gap-8">
            {/* Mobile-friendly schedule content */}
            <div className="w-full md:w-1/2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex h-full flex-col"
              >
                <div className="mb-6 text-center md:text-left">
                  <h2 className="font-[Marcellus] text-[32px] leading-tight md:text-[40px] lg:text-[45px]">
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
                      } catch (error) {
                        console.error('Error formatting date with ordinal:', error);
                        return 'Event Day';
                      }
                    })()}
                  </h2>
                </div>

                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mb-auto">
                  {timeSlots.map((slot, index) => (
                    <div
                      key={index}
                      className="flex min-h-[180px] flex-col justify-between rounded-[50px] bg-primaryLight p-4 sm:p-6"
                    >
                      <div>
                        <h5 className="mb-2 text-2xl font-semibold text-primary sm:mb-3 sm:text-3xl md:text-4xl">
                          Time
                        </h5>
                        <p className="text-base font-medium sm:text-lg">{slot.time}</p>
                        <div className="mt-2 space-y-1 sm:mt-3">
                          {slot.events.map((event, i) => (
                            <p key={i} className="text-md text-primaryDark sm:text-base">
                              {event}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="flex min-h-[140px] flex-col justify-between rounded-[50px] bg-primaryLight p-4 sm:min-h-[180px] sm:p-6">
                    <div>
                      <h5 className="mb-2 text-2xl font-semibold text-primary sm:mb-3 sm:text-3xl md:text-4xl">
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
                        className="flex items-start break-words text-md text-primaryDark underline transition-colors hover:text-primary sm:text-lg"
                      >
                        <FaMapMarkerAlt className="mr-2 mt-1 shrink-0" />
                        <span>{eventVenue || '1450 North Watters Road, Allen, TX'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Mobile-friendly image */}
            <div className="mb-6 w-full md:mb-0 md:w-1/2">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative h-64 overflow-hidden rounded-[50px] shadow-xl transition-all duration-700 ease-out hover:scale-105 sm:h-80 md:h-full"
              >
                <img
                  src={`${IMAGE_BASE_PATH}/images/schedule-main-2.jpg`}
                  alt="Event Celebration"
                  className="h-64 sm:h-80 md:h-96 w-full object-cover object-bottom"
                />
              </motion.div>
            </div>
          </div>

          {/* Event Details Section */}
          {(timeSlots[0]?.details || eventDescription) && (
            <div className="mt-8 rounded-[50px] bg-primaryLight p-6">
              <h3 className="mb-4 text-2xl font-semibold text-primary">Event Details</h3>
              <div className="prose max-w-none text-primaryDark">
                <div dangerouslySetInnerHTML={{ __html: timeSlots[0]?.details || eventDescription || '' }} />
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  // Original design for more than 2 time slots - Webflow inspired design
  return (
    <section className="bg-white50 py-16 text-black" id="schedule">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean, modern header */}
        <div className="mb-16 text-center">
          <span className="mb-3 block text-sm font-medium uppercase tracking-widest text-primary font-sans">
            Event Schedule
          </span>
          <h2 className="mb-5 font-[Marcellus] text-[38px] leading-tight text-gray-900 md:text-[48px]">{dateString}</h2>
          <div className="mx-auto h-0.5 w-24 border-t-2 border-primary"></div>
        </div>

        <div className="flex flex-col gap-10 lg:flex-row lg:gap-20">
          {/* Left column - Modern Image */}
          <div className="w-full lg:w-5/12">
            <div className="relative mb-10">
              <div className="aspect-[4/3] md:aspect-[3/4] overflow-hidden rounded-[50px]">
                <img
                  src={`${IMAGE_BASE_PATH}/images/schedule-main.jpg`}
                  alt="Event Celebration"
                  className="size-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Venue card with clean design */}
            <div className="rounded-[50px] border border-dashed border-gray-200 bg-gray-50 p-8 lg:p-6">
              <div className="flex items-start gap-6">
                <div className="size-12 flex shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <FaMapMarkerAlt className="text-primary" size={20} />
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-semibold text-gray-900">Venue</h3>
                  <p className="mb-4 text-base text-gray-600">{eventVenue || '1450 North Watters Road, Allen, TX'}</p>
                  <a
                    href={
                      eventData.Venue?.latitude && eventData.Venue?.longitude
                        ? `https://www.google.com/maps?q=${eventData.Venue.latitude},${eventData.Venue.longitude}`
                        : 'https://goo.gl/maps/WyM6GqFJLcZ7sG6f7'
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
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

          {/* Recurring events : Right column - Clean schedule design */}
          <div className="w-full lg:w-7/12">
            <div className="space-y-4">
              {timeSlots.map((slot, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-[50px] border border-dashed border-gray-200 bg-white transition-all hover:border-primary/30 hover:shadow-sm"
                >
                  <div
                    className="flex cursor-pointer items-center justify-between p-6"
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    aria-expanded={openIndex === index}
                    aria-controls={`schedule-content-${index}`}
                  >
                    <div className="flex items-center gap-5">
                      <div className="flex flex-col items-center">
                        <div className="size-16 flex flex-col items-center justify-center rounded-full bg-primary/10">
                          <span className="text-md font-bold uppercase text-primary">
                            {(() => {
                              try {
                                const date = new Date(slot.date);
                                return format(date, 'MMM');
                              } catch {
                                return 'DATE';
                              }
                            })()}
                          </span>
                          <span className="text-2xl font-bold text-gray-900">
                            {(() => {
                              try {
                                const date = new Date(slot.date);
                                return format(date, 'd');
                              } catch {
                                return '--';
                              }
                            })()}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 text-md font-bold text-gray-600">
                          <FaClock size={14} />
                          <span>{slot.time}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      className={`size-9 flex items-center justify-center rounded-full transition-all duration-300 ${
                        openIndex === index ? 'rotate-180 bg-primary text-white' : 'bg-gray-100 text-gray-600'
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
                        <div className="border-t border-gray-100 p-6 pt-3">
                          <div className="pl-20">
                            <div className="prose max-w-none text-gray-700 font-sans">
                              {slot.details ? (
                                <div dangerouslySetInnerHTML={{ __html: slot.details }} />
                              ) : slot.events.length > 1 ? (
                                <ul className="space-y-2 pl-4 list-disc">
                                  {slot.events.map((event, i) => (
                                    <li key={i}>{event}</li>
                                  ))}
                                </ul>
                              ) : index === 0 && eventDescription ? (
                                <div dangerouslySetInnerHTML={{ __html: eventDescription }} />
                              ) : (
                                <p>
                                  Join us for this special event at Radha Krishna Temple of Dallas. We look forward to
                                  your participation.
                                </p>
                              )}
                            </div>
                            <button
                              onClick={() => handleRegisterClick(slot.date)}
                              className="mt-4 text-primary underline hover:text-blue-800 hover:underline"
                            >
                              Click to Register
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <div className="inline-block rounded-[30px] border border-dashed border-gray-200 px-8 py-6">
                <p className="mb-0 text-gray-600">
                  We look forward to seeing you at our upcoming events. Join us for a spiritually enriching experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
