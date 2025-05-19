'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const HealthFair: React.FC = () => {
  // Carousel state and functions (similar to the Gallery component)
  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = 5; // Updated to match the actual number of images

  // Images for the carousel
  const carouselImages = [
    'health-fair-1.webp',
    'health-fair-5.webp',
    'health-fair-6.webp',
    'health-fair-7.webp',
    'health-fair-8.webp',
  ];

  // Autoplay functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(interval);
  }, [totalSlides]);

  // Navigation functions
  const nextSlide = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    },
    [totalSlides],
  );

  const prevSlide = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    },
    [totalSlides],
  );

  const goToSlide = useCallback((index: number) => {
    setActiveSlide(index);
  }, []);

  // Base URL for images
  const baseURL = process.env.NEXT_PUBLIC_IMAGE_URL || '';

  return (
    <div className="bg-primaryDark font-marcellus">
      <section className="relative mt-32 py-16">
        {/* Back button */}
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-8">
            <Link
              href="/dallas-yoga-fest"
              className="inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-primary shadow-sm transition-all duration-300 hover:bg-primary/20"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="mr-2 size-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Dallas Yoga Fest
            </Link>
          </div>

          {/* Section header */}
          <div className="relative mb-16 text-center">
            <div className="mx-auto h-0.5 w-16 bg-primary/40" data-aos="fade-up" data-aos-duration="600"></div>
            <h2 className="mt-6 text-4xl font-bold text-primary lg:text-5xl" data-aos="fade-up" data-aos-duration="800">
              Health Fair & Blood Drive
            </h2>
            <p
              className="mx-auto mt-4 max-w-2xl text-gray-600"
              data-aos="fade-up"
              data-aos-duration="800"
              data-aos-delay="100"
            >
              Join us for a day of wellness, health screenings, and community service
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Left column - Carousel */}
            <div className="overflow-hidden rounded-3xl shadow-md" data-aos="fade-right" data-aos-duration="800">
              <div className="relative min-h-[400px] h-full">
                {/* Carousel images */}
                {carouselImages.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 h-full w-full transition-opacity duration-500 ease-in-out ${
                      activeSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  >
                    <Image
                      src={`${baseURL}/dallas-yoga-fest/${image}`}
                      alt={`Health Fair - image ${index + 1}`}
                      className="size-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                ))}

                {/* Carousel controls */}
                <div className="absolute inset-0 z-20 flex items-center justify-between p-4">
                  <button
                    onClick={prevSlide}
                    className="rounded-full bg-black/30 p-2 text-white shadow-sm transition-colors hover:bg-black/50"
                    aria-label="Previous slide"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="size-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={nextSlide}
                    className="rounded-full bg-black/30 p-2 text-white shadow-sm transition-colors hover:bg-black/50"
                    aria-label="Next slide"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="size-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>

                {/* Dots indicator */}
                <div className="absolute inset-x-0 bottom-4 z-20 flex justify-center space-x-2">
                  {carouselImages.map((_, index) => (
                    <button
                      key={index}
                      className={`h-2 rounded-full shadow-sm transition-all ${
                        activeSlide === index ? 'w-6 bg-white' : 'w-2 bg-white/60'
                      }`}
                      onClick={() => goToSlide(index)}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right column - Content */}
            <div className="flex flex-col space-y-6" data-aos="fade-left" data-aos-duration="800" data-aos-delay="100">
              <div className="rounded-3xl bg-white/80 p-6 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <div className="mb-3 flex items-center">
                  <div className="mr-2 h-5 w-1 rounded bg-primary/50"></div>
                  <span className="text-xs font-medium uppercase tracking-wider text-primary/80">Event Details</span>
                </div>
                <h3 className="mb-4 text-xl font-bold text-primary">FREE COMMUNITY: Health Is Wealth - HEALTH FAIR</h3>
                <p className="mb-3 text-gray-700">
                  <span className="font-semibold">Date/Time:</span> Saturday, June 21, 2025 - 9:00 AM – 12:00 PM
                </p>
                <p className="mb-3 text-gray-700">
                  <span className="font-semibold">Venue:</span> CICE - Main Hall at Radha Krishna Temple, 1450 N.
                  Watters Rd. Allen, TX 75013
                </p>
                <div className="mt-4">
                  <Link
                    href="https://www.radhakrishnatemple.net/DallasYogaFest#register"
                    className="inline-flex items-center rounded-full bg-primary px-5 py-2 text-white shadow-md transition-colors group hover:bg-primary/90"
                  >
                    <span className="mr-2">Sign Up</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="size-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>

              <div className="rounded-3xl bg-white/80 p-6 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg">
                <div className="mb-3 flex items-center">
                  <div className="mr-2 h-5 w-1 rounded bg-primary/50"></div>
                  <span className="text-xs font-medium uppercase tracking-wider text-primary/80">
                    Blood Draw Test Drive
                  </span>
                </div>
                <h3 className="mb-2 text-xl font-bold text-primary">Blood Draw Test Drive </h3>
                <p className="mb-4 text-gray-700">
                  We will hold a blood draw for the community two weeks before and a free consultation two weeks later
                  at the health fair.
                </p>
                <p className="mb-4 text-gray-700">
                  <span className="font-semibold">Date/Time:</span> June 8th 7:00 AM - Helium testing
                </p>
                <div className="mt-2">
                  <a
                    href="https://rktdallas.live/blood-test"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full bg-primary/10 px-5 py-2 text-primary shadow-sm transition-colors group hover:bg-primary/20"
                  >
                    <span className="mr-2">Register for Blood Test</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="size-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Health Screenings Section */}
          <div className="mx-auto mt-12 max-w-6xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {/* Health Screenings & Information */}
              <div
                className="rounded-3xl bg-white/80 p-6 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg"
                data-aos="fade-up"
                data-aos-duration="800"
              >
                <div className="mb-3 flex items-center">
                  <div className="mr-2 h-5 w-1 rounded bg-primary/50"></div>
                  <span className="text-xs font-medium uppercase tracking-wider text-primary/80">Free Screenings</span>
                </div>
                <h3 className="mb-4 text-xl font-bold text-primary">Health Screenings & Information</h3>

                <div className="mb-4 grid grid-cols-2 gap-2">
                  {[
                    'Cholesterol',
                    'Blood Pressure',
                    'Diabetes',
                    'Sleep',
                    "Women's Health/Mammogram",
                    'Mental Health',
                    'Cardiology',
                    'Weight Loss',
                    'Internal Medicine',
                    'Lifestyle Medicine',
                    'Holistic Health',
                    '& more',
                  ].map((item, index) => (
                    <div key={index} className="flex items-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="mr-2 size-5 flex-shrink-0 text-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-md border-l-4 border-yellow-400 bg-yellow-50 px-4 py-3">
                  <p className="text-sm font-medium text-yellow-800">Hot Tip</p>
                  <p className="text-sm text-yellow-700">
                    Bring any recent medical reports/test results for a more meaningful interpretation.
                  </p>
                </div>

                <div className="mt-4">
                  <h4 className="mb-2 font-bold text-primary">Open Q&A Sessions</h4>
                  <p className="text-gray-700">
                    9:30 AM - 10:00 AM and 10:30 AM - 11:00 AM - Open Question Answers on different Health topics
                  </p>
                </div>

                <div className="mt-4">
                  <h4 className="mb-2 font-bold text-primary">CPR Training</h4>
                  <p className="text-gray-700">9:00 AM - 12:00 PM</p>
                </div>
              </div>

              {/* Blood Drive Section */}
              <div
                className="rounded-3xl bg-white/80 p-6 shadow-md backdrop-blur-sm transition-all duration-300 hover:shadow-lg"
                data-aos="fade-up"
                data-aos-duration="800"
                data-aos-delay="100"
              >
                <div className="mb-3 flex items-center">
                  <div className="mr-2 h-5 w-1 rounded bg-red-500"></div>
                  <span className="text-xs font-medium uppercase tracking-wider text-red-500">Save Lives</span>
                </div>
                <h3 className="mb-4 text-xl font-bold text-primary">Blood Drive by Carter BloodCare</h3>

                <p className="mb-3 text-gray-700">
                  <span className="font-semibold">Location:</span> Carter BloodCare Bus, 1292 Bossy Boots Dr, Allen, TX
                  75013
                </p>

                <p className="mb-3 text-gray-700">
                  <span className="font-semibold">Contact:</span> Sunil Verma
                </p>

                <div className="mb-4 flex flex-col space-y-2">
                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mr-2 size-5 text-red-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span className="text-gray-700">Photo ID Required</span>
                  </div>

                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mr-2 size-5 text-red-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <span className="text-gray-700">800-366-2834</span>
                  </div>

                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mr-2 size-5 text-red-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="text-gray-700">CarterBloodCare.org</span>
                  </div>

                  <div className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="mr-2 size-5 text-red-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                      />
                    </svg>
                    <span className="text-gray-700">Text CBCDonate to 999-777</span>
                  </div>
                </div>

                <p className="italic text-xs text-gray-500">
                  While supplies last. Appreciation gifts may be substituted for a different gift.
                </p>

                <div className="mt-6">
                  <a
                    href="https://www.greatpartners.org/donor/schedules/drive_schedule/161622"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex w-full items-center justify-center rounded-full bg-red-500 px-5 py-2 text-white shadow-md transition-colors hover:bg-red-600 md:w-auto"
                  >
                    <span className="mr-2">Schedule Appointment</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="size-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HealthFair;
