// components/ProgramSchedule.jsx
import React from 'react';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function ProgramSchedule() {
  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 800,
      easing: 'ease-out',
      once: true,
      offset: 100,
    });

    // Refresh AOS when component mounts
    AOS.refresh();

    return () => {
      // Clean up if needed
    };
  }, []);

  return (
    <section id="LTP_Schedule" className="bg-white py-16 md:py-24 lg:py-32 relative text-primaryDark">
      <h2 data-aos="fade-up" className="text-center mb-12 text-4xl md:text-5xl font-marcellus text-primary">
        Program Schedule
      </h2>

      <div className="max-w-7xl mx-auto px-4 font-marcellus">
        {/* First Section: Meet & Greet and Lecture Series */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="flex flex-col md:flex-row items-start justify-between mb-12 pb-12 border-b border-primary"
        >
          <div className="md:w-1/2 pr-8">
            <h3 className="text-3xl font-medium text-primaryDark mb-5">Meet & Greet with Swamiji</h3>

            <p className="text-xl text-primary font-medium mb-4">Aug 2nd - Aug 6th (Saturday - Wednesday)</p>

            <div className="mb-6">
              <p className="mb-1">
                <span className="font-semibold">Meet & Greet with Swamiji:</span> 6:45 PM - 7:15 PM
              </p>
              <p className="mb-1">
                <span className="font-semibold">Lecture Series on 7 Divine Laws:</span> 7:15 PM - 9:00 PM
              </p>
            </div>

            <Link
              href="#register"
              className="inline-block text-primary font-medium hover:text-brightGold transition-colors duration-300"
            >
              Register Now →
            </Link>
          </div>

          <div className="md:w-1/2 mt-6 md:mt-0 overflow-hidden rounded-lg group">
            <div className="relative w-full h-[300px] transform transition-transform duration-700 ease-out group-hover:scale-105 rounded-lg overflow-hidden bg-gray-100">
              <Image
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Schedule-3.JPG`}
                alt="Meet & Greet with Swamiji"
                layout="fill"
                objectFit="cover"
                className="object-cover rounded-lg"
                priority
              />
            </div>
          </div>
        </div>

        {/* Second Section: Yoga and Lecture Series */}
        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="flex flex-col md:flex-row items-start justify-between mb-12 pb-12 border-b border-primary"
        >
          <div className="md:w-1/2 pr-8">
            <h3 className="text-3xl font-medium text-primaryDark mb-5">Yoga</h3>

            <p className="text-xl text-primary font-medium mb-4">Aug 7th - Aug 8th (Thursday - Friday)</p>

            <div className="mb-6">
              <p className="mb-1">
                <span className="font-semibold">Yoga Session:</span> 6:00 PM - 7:00 PM
              </p>
              <p className="mb-1">
                <span className="font-semibold">Lecture Series on 7 Divine Laws:</span> 7:15 PM - 9:00 PM
              </p>
            </div>

            <Link
              href="#register"
              className="inline-block text-primary font-medium hover:text-brightGold transition-colors duration-300"
            >
              Register Now →
            </Link>
          </div>

          <div className="md:w-1/2 mt-6 md:mt-0 overflow-hidden rounded-lg group">
            <div className="relative w-full h-[300px] transform transition-transform duration-700 ease-out group-hover:scale-105 rounded-lg overflow-hidden bg-gray-100">
              <Image
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Schedule-2.webp`}
                alt="Yoga"
                layout="fill"
                objectFit="cover"
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Third Section: Morning Walk */}
        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="flex flex-col md:flex-row items-start justify-between mb-12 pb-12 border-b border-primary"
        >
          <div className="md:w-1/2 pr-8">
            <h3 className="text-3xl font-medium text-primaryDark mb-5">Morning Walk with Swamiji</h3>

            <p className="text-xl text-primary font-medium mb-4">Aug 3rd - Aug 8th (Sunday - Friday)</p>

            <div className="mb-6">
              <p className="mb-1">
                <span className="font-semibold">Morning Walk & Breakfast:</span> 6:30 AM - 8:00 AM
              </p>
            </div>

            <Link
              href="#register"
              className="inline-block text-primary font-medium hover:text-brightGold transition-colors duration-300"
            >
              Register Now →
            </Link>
          </div>

          <div className="md:w-1/2 mt-6 md:mt-0 overflow-hidden rounded-lg group">
            <div className="relative w-full h-[300px] transform transition-transform duration-700 ease-out group-hover:scale-105 rounded-lg overflow-hidden bg-gray-100">
              <Image
                src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/images/Schedule-1.jpg`}
                alt="Morning Walk with Swamiji"
                layout="fill"
                objectFit="cover"
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
