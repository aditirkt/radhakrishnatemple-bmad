'use client';

import React, { useState, useEffect } from 'react';

import Link from 'next/link';

import { FaCalendarAlt, FaClock } from 'react-icons/fa';
import { format, parseISO, isPast, isToday } from 'date-fns';
import { useEventData } from '@/modules/events/context/EventContext';
import { LiveStreamScheduleItem } from '@/types/event'; // Import the type from the central type definition

// Define props interface
export interface HeroSectionProps {
  eventData?: {
    EventTitle?: string;
    EventSubtitle?: string;
    BannerURL?: string;
    ImageURL?: string;
    StartTime?: string;
    EndTime?: string | null;
    TimeZone?: string;
    EventURLSlug?: string;
    liveStreamSchedule?: LiveStreamScheduleItem[];
  };
}

export default function HeroSection({ eventData }: HeroSectionProps) {
  // Get shared data from context
  const { liveStreamSchedule, isLoading: contextLoading } = useEventData();

  // Extract values from props with fallbacks
  const title = eventData?.EventTitle || 'Celebration';
  const subtitle = eventData?.EventSubtitle || 'At Radha Krishna Temple of Dallas';
  const defaultDesktopBanner = `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/banner.jpeg`;
  const defaultMobileBanner = `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/banner-mobile.jpeg`;

  // Initialize background image with fallback
  const [bgImage, setBgImage] = useState(defaultDesktopBanner);

  // Initialize background position for mobile cropping
  const [bgPosition, setBgPosition] = useState('center center');

  // Track event status
  const [isEventPassed, setIsEventPassed] = useState(false);
  // We'll keep these state variables but mark them with underscore to indicate
  // they're used in the effect but not directly rendered
  const [_isEventToday, setIsEventToday] = useState(false);
  const [_isUpcoming, setIsUpcoming] = useState(false);

  // State for schedule data - use context data if available
  const [localLiveStreamSchedule, setLocalLiveStreamSchedule] = useState<LiveStreamScheduleItem[] | null>(
    eventData?.liveStreamSchedule || null,
  );

  // Use context loading state if we're waiting for liveStreamSchedule
  const [isLoading, setIsLoading] = useState(!eventData?.liveStreamSchedule && contextLoading);

  // State for formatted date and time
  const [formattedDate, setFormattedDate] = useState('');
  const [formattedTime, setFormattedTime] = useState('');
  // Mark with underscore since it's used in the effect but not directly rendered
  const [_nextEventDate, setNextEventDate] = useState<Date | null>(null);

  // Update local schedule when context data changes
  useEffect(() => {
    if (liveStreamSchedule) {
      setLocalLiveStreamSchedule(liveStreamSchedule);
      setIsLoading(false);
    }
  }, [liveStreamSchedule]);

  // Format time string from HH:MM:SS to 12-hour format
  const formatTimeString = (timeString: string): string => {
    if (!timeString.includes(':')) return timeString;

    try {
      const [hoursStr, minutesStr] = timeString.split(':');
      const hours = parseInt(hoursStr, 10);
      const minutes = parseInt(minutesStr, 10);

      if (isNaN(hours) || isNaN(minutes)) return timeString;

      const period = hours >= 12 ? 'PM' : 'AM';
      const hours12 = hours % 12 || 12; // Convert to 12-hour format

      return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
    } catch (error) {
      console.error('Error formatting time string:', error);
      return timeString;
    }
  };

  // Manual time conversion - only use for ISO format strings
  const convertUTCToCentralTime = (
    isoString: string,
  ): {
    date: Date;
    formattedTime: string;
    timezoneSuffix: string;
  } => {
    try {
      // Parse UTC ISO string
      const date = parseISO(isoString);

      // Get UTC hours and minutes
      const utcHours = date.getUTCHours();
      const minutes = date.getUTCMinutes();

      // Determine if within DST (rough approximation)
      const month = date.getUTCMonth();
      const isDST = month > 2 && month < 11;

      // Convert hours to Central Time (UTC-6 for CST, UTC-5 for CDT)
      const offset = isDST ? 5 : 6;
      let centralHours = utcHours - offset;

      // Adjust for day change if needed
      const dayDiff = centralHours < 0 ? -1 : 0;
      if (centralHours < 0) centralHours += 24;

      // Create a display date
      const displayDate = new Date(date);
      if (dayDiff !== 0) {
        displayDate.setUTCDate(displayDate.getUTCDate() + dayDiff);
      }

      // Determine am/pm - after correcting the hours
      const period = centralHours >= 12 ? 'PM' : 'AM';

      // Convert to 12-hour format correctly
      const hours12 = centralHours % 12;
      // Handle noon and midnight correctly
      const displayHours = hours12 === 0 ? 12 : hours12;

      // Create formatted time string with proper padding
      const formattedTime = `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;

      return {
        date: displayDate,
        formattedTime,
        timezoneSuffix: isDST ? 'CDT' : 'CST',
      };
    } catch (error) {
      console.error('Error converting UTC to Central Time:', error);
      return {
        date: new Date(),
        formattedTime: '',
        timezoneSuffix: 'CST',
      };
    }
  };

  // Find the next upcoming event date from schedule
  useEffect(() => {
    // Skip if still loading
    if (isLoading) return;

    let foundNextEvent = false;
    let nextDate: Date | null = null;

    // Check schedule items first
    if (localLiveStreamSchedule && localLiveStreamSchedule.length > 0) {
      // Sort schedule items by date
      const sortedSchedule = [...localLiveStreamSchedule].sort((a, b) => {
        const dateA = new Date(a.Date).getTime();
        const dateB = new Date(b.Date).getTime();
        return dateA - dateB;
      });

      // Find the first future event
      for (const item of sortedSchedule) {
        try {
          if (item.Date && item.StartTime) {
            // Create date object for comparison
            const startDate = parseISO(item.Date);

            // Format event date for display
            const displayDate = format(startDate, 'EEEE, MMMM d, yyyy');

            // Check if this event is in the future or today
            if (!isPast(startDate) || isToday(startDate)) {
              nextDate = startDate;

              // Set formatted date
              setFormattedDate(displayDate);

              // Format time display
              // Check if item has TimeZone
              const timeZone = item.TimeZone || 'CST';

              // Format start time and end time
              const formattedStartTime = formatTimeString(item.StartTime);
              let timeDisplay = '';

              if (item.EndTIme) {
                const formattedEndTime = formatTimeString(item.EndTIme);
                timeDisplay = `${formattedStartTime} - ${formattedEndTime} ${timeZone}`;
              } else {
                timeDisplay = `${formattedStartTime} ${timeZone}`;
              }

              setFormattedTime(timeDisplay);
              foundNextEvent = true;
              break;
            }
          }
        } catch (error) {
          console.error('Error parsing schedule date:', error, item);
        }
      }
    }

    // Fallback to event start date if no future schedule item found
    if (!foundNextEvent && eventData?.StartTime) {
      try {
        // Check if it's an ISO date (contains 'T' or 'Z')
        if (eventData.StartTime.includes('T') || eventData.StartTime.includes('Z')) {
          // Convert the StartTime ISO string to Central Time
          const {
            date: startTimeCentral,
            formattedTime: startTimeFormatted,
            timezoneSuffix,
          } = convertUTCToCentralTime(eventData.StartTime);

          nextDate = startTimeCentral;

          // Format date
          setFormattedDate(format(startTimeCentral, 'EEEE, MMMM d, yyyy'));

          // Format time
          let timeDisplay = startTimeFormatted;

          if (eventData.EndTime) {
            const { formattedTime: endTimeFormatted } = convertUTCToCentralTime(eventData.EndTime);
            timeDisplay = `${startTimeFormatted} - ${endTimeFormatted} ${timezoneSuffix}`;
          } else {
            timeDisplay = `${startTimeFormatted} ${timezoneSuffix}`;
          }

          setFormattedTime(timeDisplay);
        } else {
          // Handle time directly (it's already in the correct format)
          // Parse the date from the event data
          const timezone = eventData.TimeZone || 'CST';
          const currentDate = new Date(); // Use current date if not provided

          nextDate = currentDate;

          // Format date
          setFormattedDate(format(currentDate, 'EEEE, MMMM d, yyyy'));

          // Format time display
          const formattedStartTime = formatTimeString(eventData.StartTime);
          let timeDisplay = '';

          if (eventData.EndTime) {
            const formattedEndTime = formatTimeString(eventData.EndTime);
            timeDisplay = `${formattedStartTime} - ${formattedEndTime} ${timezone}`;
          } else {
            timeDisplay = `${formattedStartTime} ${timezone}`;
          }

          setFormattedTime(timeDisplay);
        }
      } catch (error) {
        console.error('Error parsing event start date:', error);
      }
    }

    // Set event status if we have a next date
    if (nextDate) {
      setNextEventDate(nextDate);

      // Check event status
      try {
        // These status variables are used for UI conditions
        const eventPassed = isPast(nextDate) && !isToday(nextDate);
        const eventIsToday = isToday(nextDate);
        const eventIsUpcoming = !isPast(nextDate) || eventIsToday;

        setIsEventPassed(eventPassed);
        setIsEventToday(eventIsToday);
        setIsUpcoming(eventIsUpcoming);
      } catch (error) {
        console.error('Error checking event status:', error);
      }
    }
  }, [localLiveStreamSchedule, isLoading, eventData?.StartTime, eventData?.EndTime, eventData?.TimeZone]);

  // Handle responsive images
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        // For mobile: check for explicit ImageURL first
        if (eventData?.ImageURL) {
          setBgImage(eventData.ImageURL);
          setBgPosition('center center'); // Reset position when using mobile image
        } else if (eventData?.BannerURL) {
          // Use desktop banner with adjusted crop position
          setBgImage(eventData.BannerURL);
          setBgPosition('center top'); // Crop from top for mobile
        } else {
          // Last fallback to default mobile image
          setBgImage(defaultMobileBanner);
          setBgPosition('center center');
        }
      } else {
        // For desktop: use provided URL or default desktop image
        setBgImage(eventData?.BannerURL || defaultDesktopBanner);
        setBgPosition('center center'); // Reset to center for desktop
      }
    };

    // Set initial background based on screen size
    handleResize();

    // Add event listener for window resize
    window.addEventListener('resize', handleResize);

    // Clean up event listener
    return () => window.removeEventListener('resize', handleResize);
  }, [eventData, defaultDesktopBanner, defaultMobileBanner]);

  return (
    <section
      className="relative h-screen flex items-center justify-center rounded-b-[50px] px-4 sm:px-12"
      style={{
        backgroundImage: `url('${bgImage}')`,
        backgroundPosition: bgPosition,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Overlay Filter */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 rounded-b-[50px]"></div>

      {/* Content Container - Centered Both Vertically and Horizontally */}
      <div className="text-white max-w-4xl px-6 sm:px-12 text-center z-10 relative">
        {/* Text with highlight/shadow effect */}
        <h1 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight text-shadow-lg font-marcellus">{title}</h1>
        <p className="text-lg sm:text-xl mb-5 text-shadow-md opacity-90">{subtitle}</p>

        {/* Event Status Banner */}
        {isEventPassed && (
          <div className="mb-4 bg-gray-600/80 backdrop-blur-sm text-white rounded-full px-6 py-2 inline-block">
            <span className="font-medium">This event has passed</span>
          </div>
        )}

        {/* Date and Time Information */}
        {isLoading ? (
          <div className="mb-8 flex flex-col items-center">
            <div className="text-white text-opacity-80">Loading schedule...</div>
          </div>
        ) : (
          (formattedDate || formattedTime) && (
            <div className="mb-8 flex flex-col items-center">
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-center mb-1">
                {formattedDate && (
                  <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white">
                    <FaCalendarAlt className="mr-2 text-primary" />
                    <span className="text-sm sm:text-base font-medium">{formattedDate}</span>
                  </div>
                )}
                {formattedTime && (
                  <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white">
                    <FaClock className="mr-2 text-primary" />
                    <span className="text-sm sm:text-base font-medium">{formattedTime}</span>
                  </div>
                )}
              </div>
            </div>
          )
        )}

        {/* Buttons - Centered */}
        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0 items-center justify-center">
          {!isEventPassed && (
            <Link
              href="#register"
              className="border border-white bg-white text-primary text-center uppercase tracking-wider rounded-md px-8 sm:px-12 py-3 font-marcellus text-base sm:text-lg transition duration-300 hover:bg-primary hover:text-white w-full sm:w-auto shadow-lg hover:shadow-xl"
            >
              Register Now
            </Link>
          )}

          <Link
            href="#schedule"
            className="border border-primary rounded-md text-white text-center uppercase tracking-wider bg-transparent px-8 sm:px-12 py-3 font-marcellus text-base sm:text-lg transition duration-300 hover:bg-primary hover:border-primary w-full sm:w-auto shadow-lg"
          >
            Schedule
          </Link>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/70 to-transparent"></div>
    </section>
  );
}
