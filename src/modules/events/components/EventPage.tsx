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
import Gallery from '@/pages-ui/event-pages/Gallery';
import FAQSection from '@/pages-ui/event-pages/Faq';
import SponsorsSection from '@/pages-ui/layout/Sponsors';
import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';
import Sponsorship from '@/pages-ui/event-pages/sponsorship';

interface EventPageProps {
  eventSlug: string;
  initialData?: EventData;
}

// Define interfaces for components that need eventSlug
interface ScheduleSectionProps {
  eventSlug: string;
}

interface GalleryProps {
  eventSlug: string;
}

interface FAQSectionProps {
  eventSlug: string;
}

interface SponsorsSectionProps {
  eventSlug: string;
}

// Define interfaces for components that need eventData
interface HeroSectionProps {
  eventData: EventData;
}

interface DescriptionSectionProps {
  eventData: EventData;
}

interface RegistrationFormProps {
  uuid: string;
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
          {/* @ts-ignore */}
          <HeroSection eventData={initialData} />
          {/* @ts-ignore */}
          <DescriptionSection eventData={initialData} />
        </>
      )}
      <HighlightsSection />
      {/* @ts-ignore */}
      <ScheduleSection eventSlug={eventSlug} />
      {/* @ts-ignore */}
      <Sponsorship eventSlug={eventSlug} />
      {hasRegistration && (
        /* @ts-ignore */
        <RegistrationForm uuid={uuid} />
      )}
      {/* @ts-ignore */}
      <Gallery eventSlug={eventSlug} />
      {/* @ts-ignore */}
      <FAQSection eventSlug={eventSlug} />
      {/* @ts-ignore */}
      <SponsorsSection eventSlug={eventSlug} />
    </>
  );
}
