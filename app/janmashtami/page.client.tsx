'use client';

import { Suspense } from 'react';

import dynamic from 'next/dynamic';

import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';

import JanmashtamiSchema from '@/pages-ui/janmashtami/JanmashtamiSchema';

import { useGsapAnimation } from '@/hooks/use-gsap-animation';

import PageServer from './page.server';

// Dynamic imports for better performance
const HeroSection = dynamic(() => import('@/pages-ui/janmashtami/HeroSection'), {
  loading: () => <div className="min-h-[100vh] bg-gray-100 animate-pulse" />,
});

const DescriptionSection = dynamic(() => import('@/pages-ui/janmashtami/DescriptionSection'), {
  loading: () => (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
      </div>
    </div>
  ),
});

const HighlightsSection = dynamic(() => import('@/pages-ui/janmashtami/HighlightsSection'), {
  loading: () => (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-80 bg-gray-100 animate-pulse rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  ),
});

const ScheduleSection = dynamic(() => import('@/pages-ui/janmashtami/ScheduleSection'), {
  loading: () => (
    <div className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="h-96 bg-gray-100 animate-pulse rounded-lg" />
      </div>
    </div>
  ),
});

const RegistrationForm = dynamic(() => import('@/pages-ui/janmashtami/RegistrationForm'), {
  loading: () => (
    <div className="py-24 bg-primary">
      <div className="container mx-auto px-6">
        <div className="h-96 bg-white/20 animate-pulse rounded-lg" />
      </div>
    </div>
  ),
});

const FancyDressSection = dynamic(() => import('@/pages-ui/janmashtami/FancyDressSection'), {
  loading: () => (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
      </div>
    </div>
  ),
});

const VendorSection = dynamic(() => import('@/pages-ui/janmashtami/VendorSection'), {
  loading: () => (
    <div className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
      </div>
    </div>
  ),
});

const Sponsorship = dynamic(() => import('@/pages-ui/janmashtami/sponsorship'), {
  loading: () => (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
      </div>
    </div>
  ),
});

const GallerySection = dynamic(() => import('@/pages-ui/janmashtami/GallerySection'), {
  loading: () => (
    <div className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
      </div>
    </div>
  ),
});

const BroadcastSection = dynamic(() => import('@/pages-ui/janmashtami/BroadcastSection'), {
  loading: () => (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
      </div>
    </div>
  ),
});

const VolunteerSection = dynamic(() => import('@/pages-ui/janmashtami/Volunteer'), {
  loading: () => (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
      </div>
    </div>
  ),
});

const FaqSection = dynamic(() => import('@/pages-ui/janmashtami/FaqSection'), {
  loading: () => (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
      </div>
    </div>
  ),
});

const CommunityPartnersSection = dynamic(() => import('@/pages-ui/layout/CommunityPartners'), {
  loading: () => (
    <div className="py-16 bg-primary">
      <div className="container mx-auto px-6">
        <div className="h-64 bg-white/20 animate-pulse rounded-lg" />
      </div>
    </div>
  ),
});

const SponsorsSection = dynamic(() => import('@/pages-ui/layout/Sponsors'), {
  loading: () => (
    <div className="py-16 bg-white50">
      <div className="container mx-auto px-6">
        <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
      </div>
    </div>
  ),
});

export default function JanmashtamiPageClient() {
  const heroRef = useGsapAnimation();
  const descriptionRef = useGsapAnimation();
  const highlightsRef = useGsapAnimation();
  const scheduleRef = useGsapAnimation();
  const registrationRef = useGsapAnimation();
  const fancyDressRef = useGsapAnimation();
  const vendorRef = useGsapAnimation();
  const sponsorshipRef = useGsapAnimation();
  const galleryRef = useGsapAnimation();
  const broadcastRef = useGsapAnimation();
  const volunteerRef = useGsapAnimation();
  const communityPartnersRef = useGsapAnimation();
  const sponsorsRef = useGsapAnimation();
  const faqRef = useGsapAnimation();

  return (
    <main className="min-h-screen">
      <PageServer />
      <JanmashtamiSchema />
      <Navbar />

      {/* Hero Section - White background */}
      <section ref={heroRef} className="bg-white">
        <Suspense fallback={<div className="min-h-[100vh] bg-white animate-pulse" />}>
          <HeroSection />
        </Suspense>
      </section>

      {/* Description Section - White50 background */}
      <section ref={descriptionRef} className="bg-white50">
        <Suspense
          fallback={
            <div className="py-24 bg-white50">
              <div className="container mx-auto px-6">
                <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
              </div>
            </div>
          }
        >
          <DescriptionSection />
        </Suspense>
      </section>

      {/* Highlights Section - PrimaryLight background */}
      <section ref={highlightsRef} className="bg-primaryLight">
        <Suspense
          fallback={
            <div className="py-24 bg-primaryLight">
              <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-80 bg-gray-100 animate-pulse rounded-lg" />
                  ))}
                </div>
              </div>
            </div>
          }
        >
          <HighlightsSection />
        </Suspense>
      </section>

      {/* Schedule Section - White background */}
      <section ref={scheduleRef} className="bg-white">
        <Suspense
          fallback={
            <div className="py-24 bg-white">
              <div className="container mx-auto px-6">
                <div className="h-96 bg-gray-100 animate-pulse rounded-lg" />
              </div>
            </div>
          }
        >
          <ScheduleSection />
        </Suspense>
      </section>

      {/* Sponsorship Section - Primary background */}
      <section ref={sponsorshipRef} className="bg-white">
        <Suspense
          fallback={
            <div className="py-24 bg-primary">
              <div className="container mx-auto px-6">
                <div className="h-96 bg-white/20 animate-pulse rounded-lg" />
              </div>
            </div>
          }
        >
          <Sponsorship />
        </Suspense>
      </section>

      {/* Registration Section - Primary background */}
      <section ref={registrationRef} className="bg-primary">
        <Suspense
          fallback={
            <div className="py-24 bg-primary">
              <div className="container mx-auto px-6">
                <div className="h-96 bg-white/20 animate-pulse rounded-lg" />
              </div>
            </div>
          }
        >
          <RegistrationForm />
        </Suspense>
      </section>

      {/* Fancy Dress Section - White50 background */}
      <section ref={fancyDressRef} className="bg-white50">
        <Suspense
          fallback={
            <div className="py-24 bg-white50">
              <div className="container mx-auto px-6">
                <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
              </div>
            </div>
          }
        >
          <FancyDressSection />
        </Suspense>
      </section>

      {/* Vendor Section - PrimaryLight background */}
      <section ref={vendorRef} className="bg-primaryLight">
        <Suspense
          fallback={
            <div className="py-24 bg-primaryLight">
              <div className="container mx-auto px-6">
                <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
              </div>
            </div>
          }
        >
          <VendorSection />
        </Suspense>
      </section>

      {/* Gallery Section - White background */}
      <section ref={galleryRef} className="bg-white">
        <Suspense
          fallback={
            <div className="py-24 bg-white">
              <div className="container mx-auto px-6">
                <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
              </div>
            </div>
          }
        >
          <GallerySection />
        </Suspense>
      </section>

      {/* Broadcast Section - White50 background */}
      <section ref={broadcastRef} className="bg-white50">
        <Suspense
          fallback={
            <div className="py-24 bg-white50">
              <div className="container mx-auto px-6">
                <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
              </div>
            </div>
          }
        >
          <BroadcastSection />
        </Suspense>
      </section>

      {/* Volunteer Section - White50 background */}
      <section ref={volunteerRef} className="bg-white50">
        <Suspense
          fallback={
            <div className="py-24 bg-white50">
              <div className="container mx-auto px-6">
                <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
              </div>
            </div>
          }
        >
          <VolunteerSection />
        </Suspense>
      </section>
      {/* Sponsors Section - White50 background */}
      <section ref={sponsorsRef}>
        <Suspense
          fallback={
            <div className="py-16 bg-white50">
              <div className="container mx-auto px-6">
                <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
              </div>
            </div>
          }
        >
          <SponsorsSection />
        </Suspense>
      </section>
      {/* Community Partners Section - Primary background */}
      <section ref={communityPartnersRef}>
        <Suspense
          fallback={
            <div className="py-16 bg-primary">
              <div className="container mx-auto px-6">
                <div className="h-64 bg-white/20 animate-pulse rounded-lg" />
              </div>
            </div>
          }
        >
          <CommunityPartnersSection partnerIds={[4]} />
        </Suspense>
      </section>

      {/* FAQ Section - White background */}
      <section ref={faqRef} className="bg-white">
        <Suspense
          fallback={
            <div className="py-24 bg-white">
              <div className="container mx-auto px-6">
                <div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
              </div>
            </div>
          }
        >
          <FaqSection />
        </Suspense>
      </section>
      <Footer />
    </main>
  );
}
