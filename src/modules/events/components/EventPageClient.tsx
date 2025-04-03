'use client';

import 'aos/dist/aos.css';
import Navbar from '@/pages-ui/layout/Navbar';
import HeroSection from '@/pages-ui/event-pages/HeroSection';
import ScheduleSection from '@/pages-ui/event-pages/ScheduleSection';
import DescriptionSection from '@/pages-ui/event-pages/DescriptionSection';
import HighlightsSection from '@/pages-ui/event-pages/Highlights';
import Sponsorship from '@/pages-ui/event-pages/sponsorship';
import Footer from '@/pages-ui/layout/Footer';
import RegistrationForm from '@/pages-ui/event-pages/Registration';
import FAQSection from '@/pages-ui/event-pages/Faq';
import Gallery from '@/pages-ui/event-pages/Gallery';
import SponsorsSection from '@/pages-ui/layout/Sponsors';
import { EventData } from '@/types/event'; // Make sure this path is correct

interface EventPageClientProps {
  eventSlug: string;
  eventData: EventData;
}

// In EventPageClient.tsx
export default function EventPageClient({ eventSlug, eventData: initialData }: EventPageClientProps) {
  // Guard against null/undefined initialData
  if (!initialData) {
    return <div>No event data available</div>;
  }

  return (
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

      {/* Pass the entire initialData object for Content access and eventSlug for Chaitra Navratri detection */}
      <HighlightsSection eventData={initialData as any} eventSlug={eventSlug} />

      {eventSlug === 'chaitra-navratri' && <ScheduleSection />}
      <Sponsorship eventSlug={eventSlug} />
      {initialData.IsRegistration && <RegistrationForm uuid={initialData.uuid} />}
      <Gallery eventSlug={eventSlug} eventData={initialData} />
      <FAQSection eventSlug={eventSlug} eventData={initialData} />
      <SponsorsSection />
      <Footer />
    </div>
  );
}
