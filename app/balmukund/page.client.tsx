'use client';

import { useEffect } from 'react';

import Head from 'next/head';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from '@/pages-ui/layout/Navbar';
import HeroSection from '@/pages-ui/balmukund/HeroSection';
import Footer from '@/pages-ui/layout/Footer';

import SponsorsSection from '@/pages-ui/layout/Sponsors';
import ClassesSection from '@/pages-ui/balmukund/ClassesSection';
import ContactSection from '@/pages-ui/balmukund/ContactSection';
import LocationSection from '@/pages-ui/balmukund/LocationSection';
import NotesSection from '@/pages-ui/balmukund/NotesSection';
import RegistrationSection from '@/pages-ui/balmukund/RegistrationSection';
import DescriptionSection from '@/pages-ui/balmukund/DescriptionSection';
import FAQSection from '@/pages-ui/balmukund/FAQSection';
import HighlightsSection from '@/pages-ui/balmukund/HighlightsSection';
import ScheduleSection from '@/pages-ui/balmukund/ScheduleSection';
import ImageCarousel from '@/pages-ui/balmukund/ImageCarousel';
import Script from 'next/script';
import BooksSection from '@/pages-ui/balmukund/BooksSection';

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
              "name": "Dallas Yoga Fest 2025",
              "description": "Join Dallas Yoga Fest 2025 for 3 days of free yoga, wellness talks, sound healing, health fair, and 108 Surya Namaskar at Radha Krishna Temple, Allen, TX.",
              "image": "https://www.radhakrishnatemple.net/dallas-yoga-fest/sketch-yoga.webp",
              "startDate": "2025-06-20",
              "endDate": "2025-06-23",
              "eventStatus": "https://schema.org/EventScheduled",
              "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
              "location": {
                "@type": "Place",
                "name": "Radha Krishna Temple",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "",
                  "addressLocality": "Allen",
                  "addressRegion": "TX",
                  "postalCode": "",
                  "addressCountry": "US"
                }
              }
            }
          `}
        </script>
      </Head>
      <Navbar />
      <HeroSection />
      <DescriptionSection />
      <HighlightsSection />
      <ClassesSection />
      <ImageCarousel />
      <RegistrationSection />
      <BooksSection />
      <ScheduleSection />
      <LocationSection />
      <NotesSection />
      <FAQSection
        eventData={{
          location: {
            name: 'Radha Krishna Temple',
            address: {
              streetAddress: '',
              city: 'Allen',
              state: 'TX',
              zip: '',
              country: 'US',
            },
          },
        }}
      />
      <ContactSection />

      <SponsorsSection />

      <Footer />

      {/* Event Schema for SEO */}
      <Script
        id="event-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Event',
            name: 'Bal Mukund Program',
            description:
              'A spiritual program for children that includes meditation, yoga, festival celebrations, inspiring stories, and more.',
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
