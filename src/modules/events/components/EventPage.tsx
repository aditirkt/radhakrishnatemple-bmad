'use client';

import { useState, useEffect } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';

import { EventData } from '@/types/event';
import { EventProvider } from '@/modules/events/context/EventContext';
import HeroSection from '@/pages-ui/event-pages/HeroSection';
import DescriptionSection from '@/pages-ui/event-pages/DescriptionSection';
import HighlightsSection from '@/pages-ui/event-pages/Highlights';
import ScheduleSection from '@/pages-ui/event-pages/ScheduleSection';
import RegistrationForm from '@/pages-ui/event-pages/Registration';
// Import Gallery with its correct props interface
import Gallery from '@/pages-ui/event-pages/Gallery';
// Import FAQSection and check its required props
import FAQSection from '@/pages-ui/event-pages/Faq';
import SponsorsSection from '@/pages-ui/layout/Sponsors';
import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';
import Sponsorship from '@/pages-ui/event-pages/sponsorship';

interface EventPageProps {
  eventSlug: string;
  initialData?: EventData;
}

export default function EventPage({ eventSlug, initialData }: EventPageProps) {
  // Initialize AOS for animations
  useEffect(() => {
    AOS.init({
      once: true,
      disable: 'phone',
      duration: 750,
    });
  }, []);

  return (
    <EventProvider eventSlug={eventSlug}>
      <div className="bg-white50 font-marcellus">
        <Navbar />
        <EventContent eventSlug={eventSlug} initialData={initialData} />
        <Footer />
      </div>
    </EventProvider>
  );
}

// Define a utility function to safely transform EventData for FAQSection
function prepareEventDataForFAQ(
  data: EventData | undefined,
): { FAQ?: Array<{ id?: number; Question: string; Answer: string }>; [key: string]: unknown } | null {
  if (!data) return null;

  // Return a properly structured object
  return {
    ...data,
    // Transform FAQ if needed
  };
}

// Separate component for content to use context hook
function EventContent({ eventSlug, initialData }: EventPageProps) {
  const [hasRegistration, setHasRegistration] = useState(initialData?.IsRegistration || false);
  const [uuid, setUuid] = useState(initialData?.uuid || '');

  // Set initial values from initialData if available
  useEffect(() => {
    if (initialData) {
      setHasRegistration(initialData.IsRegistration);
      setUuid(initialData.uuid);
    }
  }, [initialData]);

  return (
    <>
      {initialData && (
        <>
          <HeroSection eventData={initialData} />
          <DescriptionSection eventData={initialData} />
        </>
      )}
      <HighlightsSection />
      <ScheduleSection
        eventData={{
          Content: undefined,
          EventDescription: '',
          EventSubtitle: '',
          StartTime: '',
          EndTime: null,
          Venue: undefined,
          uuid: '',
          EventTitle: '',
          IsRegistration: false,
          BannerURL: '',
          WhatsAppGroupUrl: null,
          ContactEmail: '',
          ContactPhoneNumber: '',
          EventURLSlug: undefined,
          EventType: undefined,
          LTProgramSchedule: undefined,
        }}
      />
      <Sponsorship eventSlug={eventSlug} />
      {hasRegistration && <RegistrationForm uuid={uuid} />}
      <Gallery eventData={initialData} />
      {/* Use the utility function to prepare data for FAQSection */}
      {initialData && prepareEventDataForFAQ(initialData) && (
        <FAQSection eventData={prepareEventDataForFAQ(initialData)!} />
      )}
      <SponsorsSection />
    </>
  );
}
