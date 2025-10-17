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
import GalleryComponent from '@/pages-ui/event-pages/Gallery';
import SponsorsSection from '@/pages-ui/layout/Sponsors';
import ScheduleSection from '@/pages-ui/event-pages/ScheduleSection';
import UpcomingEvents from '@/pages-ui/event-pages/UpcomingEvents'; // Or use { UpcomingEvents } if it's a named export
import BroadcastSection from '@/pages-ui/event-pages/broadcast';
import { EventData } from '@/types/event';

import { EventDataProvider } from '@/modules/events/context/EventContext';

// Define a type for the AOS library
interface AosType {
  init: (options: { duration: number; once: boolean; [key: string]: unknown }) => void;
}

interface EventPageClientProps {
  eventSlug: string;
  eventData: EventData;
  youtubeUrl?: string;
}

export default function EventPageClient({ eventSlug, eventData: initialData, youtubeUrl }: EventPageClientProps) {
  // Always call hooks at the top level!
  useEffect(() => {
    const initAos = async (): Promise<void> => {
      if (typeof window !== 'undefined') {
        const aosModule = await import('aos');
        const aos = aosModule.default as AosType;
        aos.init({ duration: 800, once: true });
      }
    };
    void initAos();
  }, []);

  if (!initialData) {
    return <div>No event data available</div>;
  }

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

        <HighlightsSection
          eventData={{
            ...initialData,
            Content: initialData.Content?.map((item) => ({
              ...item,
              SelectedTabContent: item.SelectedTabContent?.map((tab, index) => ({
                ...tab,
                id: `tab-${index}`,
              })),
            })),
          }}
          eventSlug={eventSlug}
        />
        {/* Show broadcast section only for sunday-satsang events */}
        {(eventSlug === 'sunday-satsang' || eventSlug === 'RKT-Weekly-Satsang') && (
          <BroadcastSection
            youtubeUrl={youtubeUrl || 'https://www.youtube.com/embed/73Gl2MYDm8o?si=p1Mvr2ikWS7yjuNf'}
          />
        )}
        <Sponsorship eventSlug={eventSlug} />
        <RegistrationForm
          uuid={initialData.uuid}
          schedule={
            initialData.liveStreamSchedule?.map((item) => ({
              Date: item.Date,
              StartTime: item.StartTime,
              EndTime: item.EndTIme || item.StartTime,
              Title: item.Details ? item.Details.replace(/<[^>]*>/g, '').trim() : 'Event',
            })) || []
          }
        />
        <GalleryComponent eventSlug={eventSlug} eventData={initialData} />
        <UpcomingEvents />
        <FAQSection eventData={initialData} />
        <SponsorsSection />
        <Footer />
      </div>
    </EventDataProvider>
  );
}
