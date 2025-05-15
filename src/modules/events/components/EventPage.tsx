'use client';

import { useState, useEffect } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';
import { EventData, EnhancedEventData } from '@/types/event';
import { EventProvider } from '@/modules/events/context/EventContext';
import HeroSection from '@/pages-ui/event-pages/HeroSection';
import DescriptionSection from '@/pages-ui/event-pages/DescriptionSection';
import HighlightsSection from '@/pages-ui/event-pages/Highlights';
import ScheduleSection from '@/pages-ui/event-pages/ScheduleSection';
import RegistrationForm from '@/pages-ui/event-pages/Registration';
import Gallery from '@/pages-ui/event-pages/Gallery';
import FAQSection from '@/pages-ui/event-pages/Faq';
import SponsorsSection from '@/pages-ui/layout/Sponsors';
import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';
import Sponsorship from '@/pages-ui/event-pages/sponsorship';
import UpcomingEvents from '@/pages-ui/event-pages/UpcomingEvents';

// IMPORTANT: Update interface to explicitly accept only EventData | EnhancedEventData | undefined
// This matches what we'll pass from page.tsx
interface EventPageProps {
  eventSlug: string;
  initialData?: EventData | EnhancedEventData; // No null, just undefined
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
    <EventProvider eventSlug={eventSlug} initialData={initialData}>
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
  data: EnhancedEventData | EventData | undefined,
): { FAQ?: Array<{ id?: number; Question: string; Answer: string }>; [key: string]: unknown } | null {
  if (!data) return null;
  // Return a properly structured object
  return {
    ...data,
    // Transform FAQ if needed
  };
}

// Create a function to prepare data for DescriptionSection
function prepareDescriptionData(data: any): any {
  if (!data)
    return {
      EventTitle: 'Event',
      EventDescription: '',
      StartTime: '',
      EndTime: null,
      Venue: undefined,
    };

  return {
    EventTitle: data.EventTitle || 'Event',
    EventDescription: data.EventDescription || '',
    StartTime: data.StartTime || '',
    EndTime: data.EndTime || null,
    Venue: data.Venue,
    Content: data.Content,
  };
}

// Separate component for content to use context hook
function EventContent({ eventSlug, initialData }: EventPageProps) {
  const [hasRegistration, setHasRegistration] = useState(initialData?.IsRegistration || false);
  const [uuid, setUuid] = useState(initialData?.uuid || '');

  // Set initial values from initialData if available
  useEffect(() => {
    if (initialData) {
      setHasRegistration(initialData.IsRegistration || false);
      setUuid(initialData.uuid || '');
    }
  }, [initialData]);

  // Check if initialData has enhanced properties
  const hasEnhancedData = (data: any): data is EnhancedEventData => {
    return data && (data.liveStreamSchedule || data.sponsorshipData);
  };

  const isEnhancedData = initialData && hasEnhancedData(initialData);

  // Prepare data for components that require specific structures
  const descriptionData = prepareDescriptionData(initialData);

  return (
    <>
      {initialData && (
        <>
          <HeroSection eventData={initialData} />
          <DescriptionSection eventData={descriptionData} eventSlug={eventSlug} />
        </>
      )}

      <HighlightsSection />

      {/* Pass enhanced data to ScheduleSection if available */}
      {isEnhancedData ? (
        <ScheduleSection eventData={initialData as EnhancedEventData} />
      ) : (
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
            EventURLSlug: eventSlug,
            EventType: undefined,
            LTProgramSchedule: undefined,
          }}
        />
      )}

      {/* Pass enhanced data to Sponsorship if available */}
      {isEnhancedData && (initialData as EnhancedEventData).sponsorshipData ? (
        <Sponsorship eventSlug={eventSlug} preloadedData={(initialData as EnhancedEventData).sponsorshipData} />
      ) : (
        <Sponsorship eventSlug={eventSlug} />
      )}

      {hasRegistration && <RegistrationForm uuid={uuid} />}

      {/* Use the existing data for Gallery */}
      <Gallery eventData={initialData} />

      {/* Use the utility function to prepare data for FAQSection */}
      {initialData && prepareEventDataForFAQ(initialData) && (
        <FAQSection eventData={prepareEventDataForFAQ(initialData)!} />
      )}

      <UpcomingEvents />
      <SponsorsSection />
    </>
  );
}
