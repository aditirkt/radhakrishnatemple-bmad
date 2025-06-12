'use client';

import { useEffect } from 'react';

import Head from 'next/head';

import Script from 'next/script';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from '@/pages-ui/layout/Navbar';
import HeroSection from '@/pages-ui/toastmasters/HeroSection';
import Footer from '@/pages-ui/layout/Footer';

import ContactSection from '@/pages-ui/toastmasters/ContactSection';
import DescriptionSection from '@/pages-ui/toastmasters/DescriptionSection';
import FAQSection from '@/pages-ui/toastmasters/FAQSection';
import HighlightsSection from '@/pages-ui/toastmasters/HighlightsSection';
import ScheduleSection from '@/pages-ui/toastmasters/ScheduleSection';
import ImageCarousel from '@/pages-ui/toastmasters/ImageCarousel';

import TestimonialsSection from '@/pages-ui/toastmasters/TestimonialsSection';
import RegistrationSection from '@/pages-ui/toastmasters/RegistrationSection';
import AboutSection from '@/pages-ui/toastmasters/AboutSection';
import LevelsSection from '@/pages-ui/toastmasters/LevelsSection';

export default function PageClient() {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <Head>
        {/* Adding the Event Schema to improve search engine visibility */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Event",
              "name": "RKT Toastmasters Junior Gavel Club",
              "description": "A structured program for Grades 6-12 students to develop public speaking and leadership skills in a supportive environment.",
              "image": "https://www.radhakrishnatemple.net/images/toastmasters/hero.webp",
              "startDate": "2024-09-01",
              "endDate": "2025-06-30",
              "eventStatus": "https://schema.org/EventScheduled",
              "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
              "location": {
                "@type": "Place",
                "name": "Radha Krishna Temple",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "1450 S. Main Street",
                  "addressLocality": "Milpitas",
                  "addressRegion": "CA",
                  "postalCode": "95035",
                  "addressCountry": "US"
                }
              }
            }
          `}
        </script>
      </Head>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <DescriptionSection />
      <HighlightsSection />
      <LevelsSection />
      <ScheduleSection />
      <ImageCarousel />
      <RegistrationSection />

      <TestimonialsSection />
      <ContactSection />
      <FAQSection />

      <Footer />

      {/* Event Schema for SEO */}
      <Script
        id="event-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Event',
            name: 'RKT Toastmasters Junior Gavel Club',
            description:
              'A structured program for Grades 6-12 students to develop public speaking and leadership skills in a supportive environment.',
            startDate: '2024-09-01',
            endDate: '2025-06-30',
            location: {
              '@type': 'Place',
              name: 'Radha Krishna Temple',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '1450 S. Main Street',
                addressLocality: 'Milpitas',
                addressRegion: 'CA',
                postalCode: '95035',
                addressCountry: 'US',
              },
            },
            organizer: {
              '@type': 'Organization',
              name: 'Radha Krishna Temple',
              url: 'https://www.radhakrishnatemple.org',
            },
          }),
        }}
      />
    </>
  );
}
