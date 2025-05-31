'use client';

import { useEffect } from 'react';

import Head from 'next/head';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from '@/pages-ui/layout/Navbar';
import HeroSection from '@/pages-ui/dallas-yoga-fest/HeroSection';
import Footer from '@/pages-ui/layout/Footer';
import DescriptionSection from '@/pages-ui/dallas-yoga-fest/DescriptionSection';
import HighlightsSection from '@/pages-ui/dallas-yoga-fest/Highlights';
import DaySchedule from '@/pages-ui/dallas-yoga-fest/ScheduleSection';
import SponsorsSection from '@/pages-ui/layout/Sponsors';
import RegistrationForm from '@/pages-ui/dallas-yoga-fest/Registration';
import Sponsorship from '@/pages-ui/dallas-yoga-fest/sponsorship';
import Gallery from '@/pages-ui/dallas-yoga-fest/Gallery';
import VendorsLinksSection from '@/pages-ui/dallas-yoga-fest/Vendors';
import ExperienceDYFSection from '@/pages-ui/dallas-yoga-fest/ExperienceDYF';
import CommunityPartnersSection from '@/pages-ui/layout/CommunityPartners';
import TeacherBio from '@/pages-ui/dallas-yoga-fest/TeacherBios';
import SocialMedia from '@/pages-ui/dallas-yoga-fest/SocialMedia';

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
      <DaySchedule />

      <RegistrationForm />
      <Gallery />

      <VendorsLinksSection />
      <Sponsorship />
      <TeacherBio />
      <SponsorsSection />
      <CommunityPartnersSection />
      <ExperienceDYFSection />
      <SocialMedia />
      <Footer />
    </>
  );
}
