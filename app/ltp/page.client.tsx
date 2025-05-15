'use client';

import { useEffect } from 'react';

import Head from 'next/head';

import AOS from 'aos';

import DescriptionSection from '@/pages-ui/ltp-2025/DescriptionSection';
import FAQSection from '@/pages-ui/ltp-2025/Faq';
import Footer from '@/pages-ui/ltp-2025/Footer';
import Gallery from '@/pages-ui/ltp-2025/Gallery';
import HeroSection from '@/pages-ui/ltp-2025/HeroSection';
import ProgramHighlights from '@/pages-ui/ltp-2025/Highlights';
import Navbar from '@/pages-ui/ltp-2025/Navbar';
import RegistrationForm from '@/pages-ui/ltp-2025/Registration';
import ScheduleSection from '@/pages-ui/ltp-2025/ScheduleSection';
import SponsorsSection from '@/pages-ui/ltp-2025/Sponsors';
import Volunteer from '@/pages-ui/ltp-2025/Volunteer';
import 'aos/dist/aos.css';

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
              "name": "Let's Talk Parenting 2025",
              "description": "Join us at Let's Talk Parenting 2025, a transformational event focused on empowering parents and nurturing children through engaging talks, workshops, and expert panels.",
              "image": "https://www.radhakrishnatemple.net/ltp/ltp-banner.webp",
              "startDate": "2025-07-12",
              "endDate": "2025-07-13",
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
        <script type="application/ld+json">
          {`
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is Let’s Talk Parenting (LTP)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "LTP is a family-focused event offering expert talks, workshops, and interactive sessions to support parenting and child development."
          }
        },
        {
          "@type": "Question",
          "name": "Is there a registration fee?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, the event is free to attend. However, registration is required for planning purposes."
          }
        },
        {
          "@type": "Question",
          "name": "Who can attend this event?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Parents, guardians, educators, and anyone interested in learning effective parenting techniques are welcome."
          }
        },
        {
          "@type": "Question",
          "name": "Are children allowed at the event?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes! There will be dedicated sessions and activities for children during the event."
          }
        },
        {
          "@type": "Question",
          "name": "Will food be provided?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, free vegetarian meals will be provided to all registered attendees."
          }
        }
      ]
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
      <ScheduleSection />
      <ProgramHighlights />
      <Gallery />
      {/* Register Section */}

      <RegistrationForm />

      <Volunteer />
      <SponsorsSection />
      <FAQSection />
      <Footer />
    </>
  );
}
