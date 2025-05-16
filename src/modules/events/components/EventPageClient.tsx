'use client';

import React, { useEffect } from 'react';

import 'aos/dist/aos.css';

import Navbar from '@/pages-ui/layout/Navbar';
import HeroSection from '@/pages-ui/event-pages/HeroSection';
import DescriptionSection from '@/pages-ui/event-pages/DescriptionSection';
import HighlightsSection from '@/pages-ui/event-pages/Highlights';
import Sponsorship from '@/pages-ui/event-pages/sponsorship';
import Footer from '@/pages-ui/layout/Footer';
import RegistrationForm from '@/pages-ui/event-pages/Registration';
import FAQSection from '@/pages-ui/event-pages/Faq';
// Import with proper name to fix import/no-named-as-default warning
import GalleryComponent from '@/pages-ui/event-pages/Gallery';
import SponsorsSection from '@/pages-ui/layout/Sponsors';
import ScheduleSection from '@/pages-ui/event-pages/ScheduleSection';
import UpcomingEvents from '@/pages-ui/event-pages/UpcomingEvents';
import { EventData } from '@/types/event'; // Make sure this path is correct

import { EventDataProvider } from '@/modules/events/context/EventContext';

// Import AOS dynamically to avoid React hooks rule violation
import dynamic from 'next/dynamic';

// Define a type for the AOS library
interface AosType {
  init: (options: { duration: number; once: boolean; [key: string]: unknown }) => void;
}

interface EventPageClientProps {
  eventSlug: string;
  eventData: EventData;
}

export default function EventPageClient({ eventSlug, eventData: initialData }: EventPageClientProps) {
  // Guard against null/undefined initialData
  if (!initialData) {
    return <div>No event data available</div>;
  }

  // Initialize AOS if it's being used
  useEffect(() => {
    // Import AOS dynamically inside the effect to avoid React hooks rule violation
    const initAos = async (): Promise<void> => {
      if (typeof window !== 'undefined') {
        // Dynamically import AOS
        const aosModule = await import('aos');
        const aos = aosModule.default as AosType;

        aos.init({
          duration: 800,
          once: true,
        });
      }
    };

    void initAos();
  }, []);

  return (
    <EventDataProvider initialEventData={initialData} eventSlug={eventSlug}>
      <div className="bg-white50 font-marcellus">
        <Navbar />
        <HeroSection eventData={initialData} />
        <DescriptionSection
          eventSlug={eventSlug}
          eventData={{
            EventTitle: initialData.EventTitle,
            EventDescription: initialData.EventDescription,
            StartTime: initialData.StartTime,
            EndTime: initialData.EndTime ?? undefined,
            Venue: initialData.Venue,
          }}
        />
        <ScheduleSection eventData={initialData} />
        {/* Use a type adapter to properly format the data for HighlightsSection */}
        <HighlightsSection
          eventData={{
            ...initialData,
            Content: initialData.Content?.map((item) => ({
              ...item,
              SelectedTabContent: item.SelectedTabContent?.map((tab, index) => ({
                ...tab,
                id: `tab-${index}`, // Add the required id property
              })),
            })),
          }}
          eventSlug={eventSlug}
        />
        <Sponsorship eventSlug={eventSlug} />
        {initialData.IsRegistration && <RegistrationForm uuid={initialData.uuid} />}
        <GalleryComponent eventSlug={eventSlug} eventData={initialData} />
        <UpcomingEvents />
        <FAQSection eventData={initialData} />
        <SponsorsSection />
        <Footer />
      </div>
    </EventDataProvider>
  );
}
