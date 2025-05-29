'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

const carouselImages = [
  'health-fair-1.webp',
  'health-fair-5.webp',
  'health-fair-6.webp',
  'health-fair-7.webp',
  'health-fair-8.webp',
];
const baseURL = process.env.NEXT_PUBLIC_IMAGE_URL || '';

const bloodTestPanels = [
  {
    category: 'Liver',
    tests: ['Albumin', 'ALP', 'ALT', 'AST', 'Bilirubin Direct', 'Total Protein', 'Bilirubin Total'],
  },
  { category: 'Pancreas', tests: ['Amylase', 'Lipase'] },
  { category: 'Blood Gasses', tests: ['Bicarbonate'] },
  {
    category: 'Renal (Kidney)',
    tests: ['Calcium', 'Creatinine', 'Creatinine Kinase', 'Blood Urea Nitrogen', 'Uric Acid'],
  },
  { category: 'Lipids', tests: ['Cholesterol', 'HDL', 'LDL', 'Triglycerides'] },
  { category: 'Electrolytes', tests: ['Magnesium', 'Sodium', 'Potassium', 'Chloride', 'Inorganic Phosphorous'] },
  { category: 'Diabetes', tests: ['HbA1c'] },
  { category: 'Iron', tests: ['Iron', 'UIBC'] },
  { category: 'Enzymes', tests: ['LDH'] },
  {
    category: 'CBC (23 tests)',
    tests: ['WBC', 'RBC', 'Hemoglobin', 'Platelets', 'Hematocrit', 'MCV', 'Neutrophils', 'and more'],
  },
  { category: 'Thyroid', tests: ['Total T3', 'Total T4', 'TSH'] },
  { category: 'Vitamins', tests: ['Vitamin D'] },
];

const HealthFair = () => {
  // Carousel state
  const [activeSlide, setActiveSlide] = useState(0);
  const totalSlides = carouselImages.length;
  const [isAnimating, setIsAnimating] = useState(false);

  // Carousel autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  // Carousel controls with animation lock
  const changeSlide = useCallback(
    (newIndex: React.SetStateAction<number>) => {
      if (isAnimating) return;

      setIsAnimating(true);
      setActiveSlide(newIndex);

      setTimeout(() => {
        setIsAnimating(false);
      }, 700); // Match duration with CSS transition
    },
    [isAnimating],
  );

  const nextSlide = useCallback(
    (e: { preventDefault: () => void }) => {
      e.preventDefault();
      changeSlide((activeSlide + 1) % totalSlides);
    },
    [activeSlide, totalSlides, changeSlide],
  );

  const prevSlide = useCallback(
    (e: { preventDefault: () => void }) => {
      e.preventDefault();
      changeSlide((activeSlide - 1 + totalSlides) % totalSlides);
    },
    [activeSlide, totalSlides, changeSlide],
  );

  const goToSlide = useCallback((i: number) => changeSlide(i), [changeSlide]);

  return (
    <div className="bg-primaryDark min-h-screen font-marcellus">
      {/* Hero Section with Parallax Effect */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-b from-primaryDark/50 to-primaryDark"></div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          {/* Back Button */}
          <div className="mb-10">
            <Link
              href="/dallas-yoga-fest"
              className="inline-flex items-center rounded-full bg-primary/20 px-5 py-2.5 text-white shadow-lg hover:bg-primary/30 transition-all duration-300 group"
            >
              <svg
                className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Dallas Yoga Fest
            </Link>
          </div>

          {/* Header */}
          <div className="mb-20 text-center">
            <div className="mx-auto h-1 w-24 bg-primary/60 mb-8 rounded-full"></div>
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              <span className="relative inline-block">
                <span className="relative z-10">Health Fair & Blood Drive</span>
              </span>
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-xl text-white/90 leading-relaxed">
              Join us for a day of wellness, free health screenings, a comprehensive blood test drive, and a community
              blood donation.
            </p>
          </div>

          {/* Main Content - Rearranged for better flow */}
          <div className="mx-auto grid max-w-6xl gap-12">
            {/* Featured Section - Carousel and Blood Test info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {/* Enhanced Carousel */}
              <div
                className="relative overflow-hidden rounded-3xl shadow-2xl border-4 border-white/20 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:border-white/30 group"
                style={{ minHeight: 450 }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50 opacity-60 z-10 rounded-3xl"></div>

                <div className="relative h-full w-full">
                  {carouselImages.map((image, idx) => (
                    <div
                      key={idx}
                      className={`absolute inset-0 h-full w-full transition-all duration-700 ${
                        activeSlide === idx ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-110'
                      }`}
                    >
                      <img
                        src={`${baseURL}/dallas-yoga-fest/${image}`}
                        alt={`Health Fair - image ${idx + 1}`}
                        className="w-full h-full object-cover rounded-2xl transition-transform duration-700"
                        style={{ minHeight: 450 }}
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  ))}

                  {/* Enhanced Carousel Controls */}
                  <div className="absolute inset-0 z-20 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={prevSlide}
                      className="rounded-full bg-black/40 p-3 text-white hover:bg-primary transition-all duration-300 transform hover:-translate-x-1"
                      aria-label="Previous slide"
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={nextSlide}
                      className="rounded-full bg-black/40 p-3 text-white hover:bg-primary transition-all duration-300 transform hover:translate-x-1"
                      aria-label="Next slide"
                    >
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>

                  {/* Enhanced Dots */}
                  <div className="absolute inset-x-0 bottom-6 z-20 flex justify-center space-x-3">
                    {carouselImages.map((_, idx) => (
                      <button
                        key={idx}
                        className={`h-2.5 rounded-full shadow-lg transition-all duration-300 ${
                          activeSlide === idx ? 'w-8 bg-primary' : 'w-2.5 bg-white/70 hover:bg-white'
                        }`}
                        onClick={() => goToSlide(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Event Info - Redesigned Card */}
              <div className="flex flex-col gap-8">
                {/* Health Fair Details */}
                <div className="rounded-3xl bg-white/90 p-8 shadow-xl backdrop-blur-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                  <div className="flex items-center mb-4">
                    <div className="mr-3 h-6 w-1.5 rounded-full bg-primary"></div>
                    <span className="text-xs font-bold uppercase tracking-widest text-primary/90">Event Details</span>
                  </div>
                  <h3 className="mb-4 text-2xl font-bold text-primary">FREE Community Health Fair</h3>
                  <ul className="mb-6 text-gray-700 space-y-3">
                    <li className="flex items-start">
                      <svg
                        className="mr-2 h-5 w-5 mt-0.5 text-primary/70"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <div>
                        <span className="font-semibold block text-gray-900">Date/Time:</span>
                        <span>Saturday, June 21, 2025 • 9:00 AM – 12:00 PM</span>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="mr-2 h-5 w-5 mt-0.5 text-primary/70"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <div>
                        <span className="font-semibold block text-gray-900">Venue:</span>
                        <span>CICE - Main Hall, Radha Krishna Temple</span>
                        <br />
                        <span>1450 N. Watters Rd, Allen, TX 75013</span>
                      </div>
                    </li>
                  </ul>
                  <Link
                    href="https://www.radhakrishnatemple.net/dallas-yoga-fest#register"
                    className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-white shadow-lg hover:bg-primary/90 transition-all duration-300 group"
                  >
                    <span className="mr-2 font-medium">Sign Up Now</span>
                    <svg
                      className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Blood Test Panel - Redesigned and Featured */}
            <div className="rounded-3xl bg-gradient-to-br from-white/95 to-white/80 p-8 shadow-xl backdrop-blur-md border border-primary/10 hover:shadow-2xl transition-all duration-500">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-center mb-4">
                    <div className="mr-3 h-6 w-1.5 rounded-full bg-primary"></div>
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">Blood Test Drive</span>
                  </div>
                  <h3 className="mb-4 text-2xl font-bold text-primary">
                    Comprehensive Blood Panel <span className="text-lg font-normal text-primary/70">(55 tests)</span>
                  </h3>

                  <ul className="mb-6 text-gray-700 space-y-3">
                    <li className="flex items-start">
                      <svg
                        className="mr-2 h-5 w-5 mt-0.5 text-primary/70"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <div>
                        <span className="font-semibold block text-gray-900">Date/Time:</span>
                        <span>Sunday, June 8, 2025 • 8:00 AM – 11:00 AM</span>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="mr-2 h-5 w-5 mt-0.5 text-primary/70"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <div>
                        <span className="font-semibold block text-gray-900">Venue:</span>
                        <span>Prem Wellness &amp; Yoga Center</span>
                        <br />
                        <span>1292 Bossy Boots Dr, Allen, TX 75013</span>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="mr-2 h-5 w-5 mt-0.5 text-primary/70"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                        />
                      </svg>
                      <div>
                        <span className="font-semibold block text-gray-900">Provider:</span>
                        <span>Healiam</span>
                      </div>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="mr-2 h-5 w-5 mt-0.5 text-primary/70"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <div>
                        <span className="font-semibold block text-gray-900">Price:</span>
                        <span>$94.99 (appointment required via Healiam app)</span>
                      </div>
                    </li>
                  </ul>

                  <div className="flex flex-wrap gap-4">
                    <a
                      href="https://rktdallas.live/blood-test"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-white shadow-lg hover:bg-primary/90 transition-all duration-300 group"
                    >
                      <span className="mr-2 font-medium">Register for Blood Test</span>
                      <svg
                        className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </a>
                  </div>

                  <div className="mt-6 rounded-lg border-l-4 border-blue-500 bg-blue-50 px-5 py-4 text-blue-800">
                    <p className="text-base">
                      <span className="font-semibold">Important:</span> Interpretation of results will be provided at
                      the RKT Annual Health Fair on June 21st, 9–11 AM.
                    </p>
                  </div>
                </div>

                <div className="flex-1">
                  {/* Modified section - Removed details/summary and showing all tests by default */}
                  <div className="bg-white/80 rounded-xl p-4 shadow-md">
                    <h3 className="font-bold text-primary text-lg mb-4">All Included Tests</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                      {bloodTestPanels.map((panel, idx) => (
                        <div key={idx} className="bg-white/80 p-3 rounded-lg">
                          <span className="font-bold text-primary block mb-1">{panel.category}:</span>
                          <span className="text-gray-700">{panel.tests.join(', ')}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Health Screenings & Blood Drive */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Health Screenings - Redesigned */}
              <div className="rounded-3xl bg-white/90 p-8 shadow-xl backdrop-blur-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="mr-3 h-6 w-1.5 rounded-full bg-primary"></div>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary/80">Free Screenings</span>
                </div>
                <h3 className="mb-6 text-2xl font-bold text-primary">Health Screenings &amp; Information</h3>

                <div className="mb-6 grid grid-cols-2 gap-y-4">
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
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center text-gray-700 group">
                      <div className="mr-3 flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                        <svg className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-lg border-l-4 border-yellow-500 bg-yellow-50 px-5 py-4">
                  <p className="text-base font-medium text-yellow-800">Hot Tip</p>
                  <p className="text-base text-yellow-700 mt-1">
                    Bring any recent medical reports/test results for a more meaningful interpretation.
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="bg-primary/5 rounded-xl p-4">
                    <h4 className="font-bold text-primary text-lg">Open Q&amp;A Sessions</h4>
                    <p className="text-gray-700 mt-1">9:30–10:00 AM and 10:30–11:00 AM – Q&amp;A on health topics</p>
                  </div>

                  <div className="bg-primary/5 rounded-xl p-4">
                    <h4 className="font-bold text-primary text-lg">CPR Training</h4>
                    <p className="text-gray-700 mt-1">9:00 AM – 12:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Blood Donation - Redesigned */}
              <div className="rounded-3xl bg-gradient-to-br from-white/90 to-white/80 p-8 shadow-xl backdrop-blur-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center mb-4">
                  <div className="mr-3 h-6 w-1.5 rounded-full bg-red-500"></div>
                  <span className="text-xs font-bold uppercase tracking-widest text-red-500">Save Lives</span>
                </div>
                <h3 className="mb-6 text-2xl font-bold text-primary">Blood Drive by Carter BloodCare</h3>

                <ul className="mb-6 text-gray-700 space-y-3">
                  <li className="flex items-start">
                    <svg
                      className="mr-2 h-5 w-5 mt-0.5 text-red-500/70"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <div>
                      <span className="font-semibold block text-gray-900">Location:</span>
                      <span>Carter BloodCare Bus</span>
                      <br />
                      <span>1292 Bossy Boots Dr, Allen, TX 75013</span>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <svg
                      className="mr-2 h-5 w-5 mt-0.5 text-red-500/70"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    <div>
                      <span className="font-semibold block text-gray-900">Contact:</span>
                      <span>Sunil Verma</span>
                    </div>
                  </li>
                </ul>

                <div className="mb-6 space-y-3">
                  <div className="flex items-center p-3 bg-red-50 rounded-lg group hover:bg-red-100 transition-colors duration-300">
                    <div className="mr-4 flex-shrink-0 h-10 w-10 rounded-full bg-red-100 flex items-center justify-center text-red-500 group-hover:bg-red-200 transition-colors duration-300">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <span className="font-medium text-lg text-red-700">Walk-ins welcome, appointments preferred.</span>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="https://ww3.greatpartners.org/donor/schedules/drive_schedule/149043"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-full bg-red-600 px-6 py-3 text-white shadow-lg hover:bg-red-700 transition-all duration-300 group"
                  >
                    <span className="mr-2 font-medium">Sign Up to Donate</span>
                    <svg
                      className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300"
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

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
      </section>

      {/* FAQ Section - New Addition */}
      <section className="relative py-16 bg-primaryDark/80">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="text-center mb-12">
            <div className="mx-auto h-1 w-16 bg-primary/60 mb-6 rounded-full"></div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg text-white/80">
              Everything you need to know about our health fair and blood drive.
            </p>
          </div>

          <div className="grid gap-6">
            {[
              {
                question: 'Do I need to fast before the comprehensive blood test?',
                answer:
                  'Yes, you should fast for 8-12 hours before your blood test appointment. Water is permitted and encouraged. Morning appointments are recommended for comfort.',
              },
              {
                question: 'How long will the health screening take?',
                answer:
                  'Most screenings take about 5-10 minutes per station. We recommend allocating 1-2 hours total to visit all stations of interest and attend Q&A sessions.',
              },
              {
                question: 'What should I bring to the Health Fair?',
                answer:
                  'Bring your ID, any recent medical reports or test results, a list of current medications, and any specific health questions you may have for our professionals.',
              },
              {
                question: 'Will I get my blood test results at the Health Fair?',
                answer:
                  'If you participate in the blood test drive on June 8th, you can bring your results to the Health Fair on June 21st where medical professionals will be available to interpret them for you.',
              },
            ].map((faq, idx) => (
              <details
                key={idx}
                className="group bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <summary className="flex items-center justify-between cursor-pointer p-6 text-white font-semibold text-lg select-none">
                  {faq.question}
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center group-open:rotate-180 transition-transform duration-500">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </summary>
                <div className="px-6 pb-6 pt-2 text-white/90">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - New Addition */}
      <section className="relative py-16 bg-gradient-to-b from-primaryDark to-primaryDark/80">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-3xl p-10 backdrop-blur-sm shadow-2xl relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative text-center text-white max-w-3xl mx-auto">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">Join Us for a Day of Wellness</h2>
              <p className="text-lg text-white/90 mb-8">
                Take a proactive step towards better health. Our comprehensive health fair offers free screenings,
                expert consultations, and opportunities to contribute to our community through blood donation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="https://www.radhakrishnatemple.net/dallas-yoga-fest#register"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-white shadow-lg hover:bg-primary/90 transition-all duration-300 group"
                >
                  <span className="mr-2 font-medium">Register Now</span>
                  <svg
                    className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <a
                  href="https://rktdallas.live/blood-test"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-white/90 px-6 py-3 text-primary shadow-lg hover:bg-white transition-all duration-300 group"
                >
                  <span className="mr-2 font-medium">Schedule Blood Test</span>
                  <svg
                    className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300"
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
      </section>
    </div>
  );
};

export default HealthFair;
