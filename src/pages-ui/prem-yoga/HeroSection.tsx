import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  const [bgImage, setBgImage] = useState(`${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/banner.jpg`);

  useEffect(() => {
    const handleResize = () => {
      setBgImage(`${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/banner.jpg`);
    };
    // Set initial background based on screen size
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section
      className="relative min-h-screen pt-16 flex lg:items-center sm:items-end justify-center bg-cover bg-center rounded-b-[50px] px-4 sm:px-12"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Overlay Filter */}
      <div className="absolute inset-0 bg-black bg-opacity-50 rounded-b-[50px]"></div>

      {/* Content Container */}
      <div className="relative text-white max-w-4xl px-6 sm:px-12 bottom-16 lg:bottom-0 lg:relative sm:bottom-16 text-center">
        {/* Logo */}
        <div className="flex justify-center ">
          <Image
            src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/prem-yoga-images/logo.png`}
            alt="Prem Yoga Logo"
            width={240}
            height={240}
          />
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight">Prem Yoga</h1>
        <p className="text-lg sm:text-xl mb-6">Wellness • Devotion • Service</p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0 items-center">
          <Link
            href="https://www.wellnessliving.com/signup/premyoga"
            target="_blank"
            rel="noopener noreferrer"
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
