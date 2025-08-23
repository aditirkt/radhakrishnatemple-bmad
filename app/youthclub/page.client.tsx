'use client';

import { useEffect } from 'react';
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

      {/* Course Schema for SEO */}
      <Script
        id="youth-club-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Course',
            name: 'Youth Club at Radhakrishna Temple',
            description:
              'Join the Youth Club at Radhakrishna Temple to develop leadership skills, engage in meaningful activities, and cultivate a deeper understanding of spiritual values. Designed for teenagers and young adults seeking personal growth and community engagement.',
            provider: {
              '@type': 'Organization',
              name: 'Radhakrishna Temple',
              url: 'https://www.radhakrishnatemple.net',
            },
            offers: {
              '@type': 'Offer',
              price: '120',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              validFrom: '2025-01-01',
            },
            hasCourseInstance: {
              '@type': 'CourseInstance',
              name: 'Youth Club - Regular Sessions',
              courseMode: 'https://schema.org/Offline',
              courseSchedule: {
                '@type': 'Schedule',
                repeatFrequency: 'https://schema.org/Weekly',
                byDay: ['https://schema.org/Sunday'],
                startTime: '12:00',
                endTime: '13:30',
              },
              location: {
                '@type': 'Place',
                name: 'Radhakrishna Temple',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: '1450 N Watters Rd',
                  addressLocality: 'Allen',
                  addressRegion: 'TX',
                  postalCode: '75013',
                  addressCountry: 'US',
                },
              },
              audience: {
                '@type': 'Audience',
                audienceType: 'Teenagers and Young Adults aged 13 to 21 years',
              },
            },
          }),
        }}
      />
    </>
  );
}
