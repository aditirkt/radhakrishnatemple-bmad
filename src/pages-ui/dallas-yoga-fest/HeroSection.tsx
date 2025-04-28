import { useState, useEffect } from 'react';
import React from 'react';
import Link from 'next/link';

export default function HeroSection() {
  const [bgVideo, setBgVideo] = useState('/dallas-yoga-fest/videos/DYF-HeroBanner.mp4');

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setBgVideo('/dallas-yoga-fest/videos/DYF-HeroBanner.mp4');
      } else {
        setBgVideo('/dallas-yoga-fest/videos/DYF-HeroBanner.mp4');
      }
    };

    if (typeof window !== 'undefined') {
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center bg-white rounded-b-[50px] overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-100 rounded-b-[50px]"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={bgVideo} type="video/mp4" />
        <source src="/dallas-yoga-fest/videos/DYF-HeroBanner.webm" type="video/webm" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay Filter */}
      <div className="absolute inset-0 bg-black bg-opacity-40 z-10 rounded-b-[50px]"></div>

      {/* Content Container */}
      <div className="relative z-20 text-white text-center px-6 sm:px-12 max-w-4xl mx-auto">
        {/* Logo - using a simpler approach with fixed width/height */}
        <div className="mb-8 flex justify-center">
          <img
            src={process.env.NEXT_PUBLIC_IMAGE_URL + `/dallas-yoga-fest/dyf-logo.png`}
            alt="Dallas Yoga Fest"
            width={64}
            height={64}
            className="object-contain"
          />
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold mb-4">Dallas Yoga Fest 2025</h1>
        <p className="text-lg sm:text-2xl font-semibold mb-4">at Radha Krishna Temple, Allen, TX</p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0 items-center justify-center mt-14">
          <Link
            href="#register"
            className="bg-primary text-white uppercase tracking-wider rounded-md px-8 sm:px-12 py-3 font-marcellus text-lg transition duration-300 hover:bg-opacity-80"
          >
            Register Now
          </Link>
          <Link
            href="#schedule"
            className="border border-white rounded-md text-white uppercase tracking-wider px-8 sm:px-12 py-3 font-marcellus text-lg transition duration-300 hover:bg-white hover:text-primary"
          >
            Schedule
          </Link>
        </div>
      </div>
    </section>
  );
}
