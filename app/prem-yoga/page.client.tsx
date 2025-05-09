'use client';

import { useEffect } from 'react';

import Head from 'next/head';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from '@/pages-ui/prem-yoga/Navbar';

import HeroSection from '@/pages-ui/prem-yoga/HeroSection';
import DescriptionSection from '@/pages-ui/prem-yoga/DescriptionSection';
import WeeklySchedule from '@/pages-ui/prem-yoga/ScheduleSection';
import { YogaWellnessHighlights } from '@/pages-ui/prem-yoga/OfferingsSection';
import { YogaScheduleWidget } from '@/pages-ui/prem-yoga/WellnessApp';
import MembershipSection from '@/pages-ui/prem-yoga/MembershipSection';
import Gallery from '@/pages-ui/prem-yoga/GallerySection';
import TestimonialSection from '@/pages-ui/prem-yoga/TestimonialsSection';
import YoutubeLinks from '@/pages-ui/prem-yoga/VideoSection';
import SocialMediaSection from '@/pages-ui/prem-yoga/SocialSection';

import Footer from '@/pages-ui/layout/Footer';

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
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-MS9DCSK');
            `,
          }}
        />
      </Head>
      <Navbar />
      <HeroSection />
      <DescriptionSection />
      <WeeklySchedule />
      <YogaWellnessHighlights />
      <YogaScheduleWidget />
      <MembershipSection />
      <Gallery />
      <TestimonialSection />
      <YoutubeLinks />
      <SocialMediaSection />
      <Footer />
    </>
  );
}
