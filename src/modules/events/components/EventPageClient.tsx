'use client';

import { useState, useEffect } from 'react';

import 'aos/dist/aos.css';
import AOS from 'aos';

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
import { EventData, EnhancedEventData } from '@/types/event';
import { prepareDescriptionData } from '@/types/description'; // Import the helper function
import UpcomingEvents from '@/pages-ui/event-pages/UpcomingEvents';
//import { getEnhancedEventBySlug } from '@/api/events';

// Updated interface to include initialData
interface EventPageClientProps {
  eventSlug: string;
  eventData: EventData | EnhancedEventData; // Accept both types
}

export default function EventPageClient({ eventSlug, eventData: initialData }: EventPageClientProps) {
  // Use state to handle initial data
  const [eventData, setEventData] = useState<EventData | EnhancedEventData | null>(initialData || null);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize AOS for animations on mount
  useEffect(() => {
    AOS.init({
      once: true,
      disable: 'phone',
      duration: 750,
    });
  }, []);

  // Check if this is an enhanced event data object
  const isEnhancedData = (data: EventData | EnhancedEventData): data is EnhancedEventData => {
    return (
      (data as EnhancedEventData).liveStreamSchedule !== undefined ||
      (data as EnhancedEventData).sponsorshipData !== undefined
    );
  };

  // Guard against null/undefined eventData
  if (!eventData) {
    return <div>No event data available</div>;
  }

  // Prepare the data for DescriptionSection
  const descriptionData = prepareDescriptionData(eventData);

  return (
    <div className="bg-white50 font-marcellus">
      <Navbar />
      <HeroSection eventData={eventData} />
      <DescriptionSection eventSlug={eventSlug} eventData={descriptionData} />

      {/* Pass the appropriate data to ScheduleSection */}
      <ScheduleSection eventData={eventData} />

      {/* Use a type adapter to properly format the data for HighlightsSection */}
      <HighlightsSection
        eventData={{
          ...eventData,
          Content: eventData.Content?.map((item) => ({
            ...item,
            SelectedTabContent: item.SelectedTabContent?.map((tab, index) => ({
              ...tab,
              id: `tab-${index}`, // Add the required id property
            })),
          })),
        }}
        eventSlug={eventSlug}
      />

      {/* Use preloaded data for Sponsorship if available */}
      {isEnhancedData(eventData) && eventData.sponsorshipData ? (
        <Sponsorship eventSlug={eventSlug} preloadedData={eventData.sponsorshipData} />
      ) : (
        <Sponsorship eventSlug={eventSlug} />
      )}

      {eventData.IsRegistration && <RegistrationForm uuid={eventData.uuid || ''} />}
      <GalleryComponent eventSlug={eventSlug} eventData={eventData} />
      <UpcomingEvents />
      <FAQSection eventData={eventData} />
      <SponsorsSection />
      <Footer />
    </div>
  );
}
