'use client';
import { useState, useEffect } from 'react';
import React from 'react';
import Link from 'next/link';

// Define props interface
export interface HeroSectionProps {
  eventData?: {
    EventTitle?: string;
    EventSubtitle?: string;
    BannerURL?: string;
    ImageURL?: string; // Mobile image URL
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
      <div className="absolute inset-0 bg-black bg-opacity-50 rounded-b-[50px]"></div>

      {/* Content Container - Centered Both Vertically and Horizontally */}
      <div className="text-white max-w-4xl px-6 sm:px-12 text-center z-10 relative">
        {/* Text with highlight/shadow effect */}
        <h1 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight text-shadow-lg">{title}</h1>
        <p className="text-lg sm:text-xl mb-6 text-shadow-md">{subtitle}</p>

        {/* Buttons - Centered */}
        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0 items-center justify-center">
          <Link
            href="#register"
            className="border border-white bg-gray-100 text-primary text-center uppercase tracking-wider rounded-md px-8 sm:px-12 py-3 font-marcellus text-base sm:text-lg transition duration-300 hover:bg-primary hover:text-white w-full sm:w-auto"
          >
            Register Now
          </Link>
          <Link
            href="#schedule"
            className="border border-primary rounded-md text-primary text-center uppercase tracking-wider bg-transparent px-8 sm:px-12 py-3 font-marcellus text-base sm:text-lg transition duration-300 hover:bg-primary hover:text-white w-full sm:w-auto"
          >
            Schedule
          </Link>
        </div>
      </div>
    </section>
  );
}
