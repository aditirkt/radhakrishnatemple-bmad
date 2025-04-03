"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

// Define props interface
export interface HeroSectionProps {
  eventData?: {
    EventTitle?: string;
    EventSubtitle?: string;
    BannerURL?: string;
  };
}

export default function HeroSection({ eventData }: HeroSectionProps) {
  // Extract values from props with fallbacks
  const title = eventData?.EventTitle || "Celebration";
  const subtitle =
    eventData?.EventSubtitle || "At Radha Krishna Temple of Dallas";

  // Initialize background image with either provided URL or default
  const [bgImage, setBgImage] = useState(
    eventData?.BannerURL ||
      `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/banner.jpeg`
  );

  // Handle responsive images
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        if (eventData?.BannerURL) {
          // Try to create a mobile version of the provided image URL
          const mobileBannerUrl = eventData.BannerURL.replace(
            /\.(jpeg|jpg|png)$/,
            "-mobile.$1"
          );
          setBgImage(mobileBannerUrl);
        } else {
          // Fall back to default mobile image
          setBgImage(
            `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/banner-mobile.jpeg`
          );
        }
      } else {
        // Use provided URL or default desktop image
        setBgImage(
          eventData?.BannerURL ||
            `${process.env.NEXT_PUBLIC_IMAGE_URL}/images/banner.jpeg`
        );
      }
    };

    // Set initial background based on screen size
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [eventData]);

  return (
    <section
      className="relative h-screen flex lg:items-center sm:items-end justify-end bg-cover bg-center rounded-b-[50px] px-4 sm:px-12"
      style={{
        backgroundImage: `url('${bgImage}')`,
      }}
    >
      {/* Overlay Filter */}
      <div className="absolute inset-0 bg-black bg-opacity-50 rounded-b-[50px]"></div>

      {/* Content Container */}
      <div className="text-white max-w-4xl px-6 sm:px-12 bottom-16 lg:bottom-0 absolute left-0 right-0 lg:relative sm:bottom-16 text-center sm:text-left">
        <h1 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight">
          {title}
        </h1>
        <p className="text-lg sm:text-xl mb-6">{subtitle}</p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0 items-center sm:items-start">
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
