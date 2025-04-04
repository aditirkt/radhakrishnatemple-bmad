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
      <h2 data-aos="fade-up" className="text-center mb-12 text-4xl md:text-5xl font-serif text-primary">
        Program Schedule
      </h2>

      <div className="max-w-7xl mx-auto px-4">
        {/* Morning Walk with Swamiji */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="flex flex-col md:flex-row items-start justify-between mb-12 pb-12 border-b border-primary"
        >
          <div className="md:w-1/2 pr-8">
            <h3 className="text-3xl font-medium text-primaryDark mb-5">Morning Walk with Swamiji</h3>

            <p className="text-xl text-primary font-medium mb-4">Aug Monday - Friday</p>

            <div className="mb-6">
              <p className="mb-1">
                <span className="font-semibold">Morning Walk & Q&A:</span> 6:30 am
              </p>
              <p className="mb-1">
                <span className="font-semibold">Soulful Kirtan & Aarti:</span> 7:30 am
              </p>
              <p className="mb-1">
                <span className="font-semibold">Breakfast:</span> 8:00 am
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
            <div className="relative w-full h-64 md:h-72 lg:h-80 transform transition-transform duration-700 ease-out group-hover:scale-105">
              <Image
                src="/images/Schedule-1.jpg"
                alt="Morning Walk with Swamiji"
                layout="responsive"
                width={640} // You can adjust this according to the image aspect ratio
                height={480} // Adjust this for the proper aspect ratio
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* Yoga and Pranayam */}
        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="flex flex-col md:flex-row items-start justify-between mb-12 pb-12 border-b border-primary"
        >
          <div className="md:w-1/2 pr-8">
            <h3 className="text-3xl font-medium text-primaryDark mb-5">Yoga and Pranayam</h3>

            <p className="text-xl text-primary font-medium mb-4">August 2–8 (Saturday–Friday)</p>

            <div className="mb-6">
              <p className="mb-1">
                <span className="font-semibold">Yoga:</span> 5:30 pm
              </p>
              <p className="mb-1">
                <span className="font-semibold">Pranayam:</span> 6:00 pm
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
            <div className="relative w-full h-64 md:h-72 lg:h-80 transform transition-transform duration-700 ease-out group-hover:scale-105">
              <Image
                src="/images/Schedule-2.webp"
                alt="Yoga and Pranayam"
                layout="responsive"
                width={640} // Adjust based on aspect ratio
                height={480}
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Discourse of Power of Thoughts */}
        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="flex flex-col md:flex-row items-start justify-between mb-12 pb-12 border-b border-primary"
        >
          <div className="md:w-1/2 pr-8">
            <h3 className="text-3xl font-medium text-primaryDark mb-5">Discourse of Power of Thoughts</h3>

            <p className="text-xl text-primary font-medium mb-4">August 2–8 (Saturday–Friday)</p>

            <div className="mb-6">
              <p className="mb-1">
                <span className="font-semibold">Enlightening discourse by Swami Mukundananda:</span> 7:00 pm
              </p>
              <p className="mb-1">
                <span className="font-semibold">Mahaprasad:</span> 8:30 pm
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
            <div className="relative w-full h-64 md:h-72 lg:h-80 transform transition-transform duration-700 ease-out group-hover:scale-105">
              <Image
                src="/images/Schedule-3.JPG"
                alt="Discourse of Power of Thoughts"
                layout="responsive"
                width={640} // Adjust according to the image aspect ratio
                height={480}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
