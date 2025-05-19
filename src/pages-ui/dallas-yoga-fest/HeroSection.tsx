'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const HeroSection = () => {
  const [bgVideo, setBgVideo] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const path = `${process.env.NEXT_PUBLIC_IMAGE_URL}/dallas-yoga-fest/videos/DYF-HeroBanner.mp4`;
      setBgVideo(path);
    }
  }, []);

  const baseURL = process.env.NEXT_PUBLIC_IMAGE_URL;

  return (
    <section
      className="relative h-screen flex items-center justify-center bg-white50 rounded-b-[50px] overflow-hidden"
      aria-label="Dallas Yoga Fest Hero Section"
    >
      {/* Background Video */}
      {bgVideo && (
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-100 rounded-b-[50px]"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src={bgVideo} type="video/mp4" />
          <source src={bgVideo.replace('.mp4', '.webm')} type="video/webm" />
          Your browser does not support the video tag.
        </video>
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40 z-10 rounded-b-[50px]" />

      {/* Content */}
      <div className="relative z-20 text-white text-center px-6 sm:px-12 max-w-4xl mx-auto">
        <div className="mb-4 flex justify-center">
          <img src={`${baseURL}/dallas-yoga-fest/dyf-logo.PNG`} alt="Dallas Yoga Fest Logo" width={200} height={200} />
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold mb-4 font-marcellus">Dallas Yoga Fest 2025</h1>
        <p className="text-lg sm:text-2xl font-semibold mb-4 font-marcellus">at Radha Krishna Temple, Allen, TX</p>
        {/* International Day of Yoga Badge */}

        <div className="w-full mb-4 mx-auto">
          <div className="w-32 h-1 bg-primary mx-auto my-2"></div>
          <div className="flex justify-center items-center ">
            <h2 className="text-xl font-marcellus font-bold text-white text-center">
              {' '}
              Celebrating International Day of Yoga • June 21, 2025
            </h2>
          </div>
        </div>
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
};

export default HeroSection;
