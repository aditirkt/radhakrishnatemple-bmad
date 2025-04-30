'use client';

import { useState, useEffect } from 'react';

import React from 'react';

import Link from 'next/link';
import { FaCalendarAlt, FaClock } from 'react-icons/fa';

import { format, parseISO } from 'date-fns';

// Define props interface
export interface HeroSectionProps {
  eventData?: {
    EventTitle?: string;
    EventSubtitle?: string;
    BannerURL?: string;
    ImageURL?: string; // Mobile image URL
    StartTime?: string; // Event start time
    EndTime?: string; // Event end time
    TimeZone?: string; // Event timezone
  };
}

export default function HeroSection({ eventData }: HeroSectionProps) {
  // Extract values from props with fallbacks
  const title = eventData?.EventTitle || 'Celebration';
  const subtitle = eventData?.EventSubtitle || 'At Radha Krishna Temple of Dallas';
  const defaultDesktopBanner = `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/banner.jpeg`;
  const defaultMobileBanner = `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/banner-mobile.jpeg`;

  // Initialize background image with fallback
  const [bgImage, setBgImage] = useState(defaultDesktopBanner);

  // Initialize background position for mobile cropping
  const [bgPosition, setBgPosition] = useState('center center');

  // Format date and time information if available
  let formattedDate = '';
  let formattedTime = '';
  let timezone = eventData?.TimeZone || 'CST';

  if (eventData?.StartTime) {
    try {
      const startDate = parseISO(eventData.StartTime);
      formattedDate = format(startDate, 'EEEE, MMMM d, yyyy');

      if (eventData.EndTime) {
        const startTime = format(startDate, 'h:mm a');
        const endDate = parseISO(eventData.EndTime);
        const endTime = format(endDate, 'h:mm a');
        formattedTime = `${startTime} - ${endTime} ${timezone}`;
      } else {
        formattedTime = `${format(startDate, 'h:mm a')} ${timezone}`;
      }
    } catch (error) {
      console.error('Error formatting date/time:', error);
    }
  }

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
  }, [eventData]);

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

        {/* Date and Time Information - NEW ADDITION */}
        {(formattedDate || formattedTime) && (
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
        )}

        {/* Buttons - Centered */}
        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0 items-center justify-center">
          <Link
            href="#register"
            className="border border-white bg-white text-primary text-center uppercase tracking-wider rounded-md px-8 sm:px-12 py-3 font-marcellus text-base sm:text-lg transition duration-300 hover:bg-primary hover:text-white w-full sm:w-auto shadow-lg hover:shadow-xl"
          >
            Register Now
          </Link>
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
