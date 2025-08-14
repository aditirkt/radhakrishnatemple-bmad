'use client';

import { useEffect } from 'react';
import Head from 'next/head';
import Script from 'next/script';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from '@/pages-ui/layout/Navbar';
import HeroSection from '@/pages-ui/youthclub/HeroSection';
import Footer from '@/pages-ui/layout/Footer';
import DescriptionSection from '@/pages-ui/youthclub/DescriptionSection';
import HighlightsSection from '@/pages-ui/youthclub/HighlightsSection';
import ScheduleSection from '@/pages-ui/youthclub/ScheduleSection';
import RegistrationSection from '@/pages-ui/youthclub/RegistrationSection';
import FAQSection from '@/pages-ui/youthclub/FAQSection';
import ContactSection from '@/pages-ui/youthclub/ContactSection';
import { Gallery as GallerySection } from '@/pages-ui/youthclub/GallerySection';
import VideoSection from '@/pages-ui/youthclub/VideoSection';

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
              "name": "RKT Youth Club 2025-2026",
              "description": "Holistic youth development program for ages 13+. Learn leadership, communication, human excellence, service mindset, and career exploration.",
              "image": "https://www.radhakrishnatemple.net/youthclub/youth-club-hero.webp",
              "startDate": "2025-08-16",
              "endDate": "2026-05-31",
              "eventStatus": "https://schema.org/EventScheduled",
              "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
              "location": {
                "@type": "Place",
                "name": "Radha Krishna Temple",
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "1450 N. Watters Road",
                  "addressLocality": "Allen",
                  "addressRegion": "TX",
                  "postalCode": "75013",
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
      <ScheduleSection />
      <RegistrationSection />
      <GallerySection />
      <VideoSection />
      <FAQSection />
      <ContactSection />
      <Footer />

      {/* Event Schema for SEO */}
      <Script
        id="event-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Event',
            name: 'RKT Youth Club Program',
            description:
              'Holistic youth development program focusing on leadership, communication, human excellence, service mindset, and career exploration.',
            startDate: '2025-08-16',
            endDate: '2026-05-31',
            location: {
              '@type': 'Place',
              name: 'Radha Krishna Temple',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '1450 N. Watters Road',
                addressLocality: 'Allen',
                addressRegion: 'TX',
                postalCode: '75013',
                addressCountry: 'US',
              },
            },
            organizer: {
              '@type': 'Organization',
              name: 'Radha Krishna Temple',
              url: 'https://radhakrishnatemple.net',
            },
          }),
        }}
      />
    </>
  );
}
