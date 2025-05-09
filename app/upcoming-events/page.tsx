'use client';

import { useEffect } from 'react';
import Head from 'next/head';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from '@/pages-ui/layout/Navbar';
import Tabs from '@/pages-ui/upcoming-events/UpcomingEvents';
import HeroSection from '@/pages-ui/upcoming-events/HeroSection';
import Footer from '@/pages-ui/layout/Footer';

export default function Home() {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <Head>
        <link rel="canonical" href="https://www.radhakrishnatemple.net/upcoming-events" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Event",
              "name": "Dallas Yoga Fest 2025",
              "description": "Discover all upcoming spiritual and cultural events at the Radha Krishna Temple of Dallas. Join us for vibrant festivals, discourses, and devotional gatherings.",
              "image": "https://www.radhakrishnatemple.net/images/description-section-1.webp",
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
      <Tabs />
      <Footer />
    </>
  );
}
