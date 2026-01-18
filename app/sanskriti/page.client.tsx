'use client';

import { useEffect, useState } from 'react';

import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';
import HeroSection from '@/pages-ui/sanskriti/HeroSection';
import DescriptionSection from '@/pages-ui/sanskriti/DescriptionSection';
import ScheduleSection from '@/pages-ui/sanskriti/ScheduleSection';
import HighlightsSection from '@/pages-ui/sanskriti/HighlightsSection';
import Contests from '@/pages-ui/sanskriti/Contests';
import VenueMapSection from '@/pages-ui/sanskriti/VenueMapSection';
import Register from '@/pages-ui/sanskriti/Register';
import Testimonials from '@/pages-ui/sanskriti/Testimonials';
import Contact from '@/pages-ui/sanskriti/Contact';
import FAQ from '@/pages-ui/sanskriti/FAQ';
import PhotoGallery from '@/pages-ui/sanskriti/PhotoGallery';
import VideoGallery from '@/pages-ui/sanskriti/VideoGallery';
import Sponsors from '@/pages-ui/layout/Sponsors';

export default function PageClient() {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      requestAnimationFrame(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Navbar />
      <section id="hero">
        <HeroSection />
      </section>

      <section id="sanskriti">
        <DescriptionSection />
      </section>

      <section id="schedule">
        <ScheduleSection />
      </section>

      <section id="highlights">
        <HighlightsSection />
      </section>

      <section id="contests">
        <Contests />
      </section>

      <section id="venue-map">
        <VenueMapSection />
      </section>

      <section id="register">
        <Register />
      </section>

      <section id="photo-gallery">
        <PhotoGallery />
      </section>

      <section id="video-gallery">
        <VideoGallery />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="faq">
        <FAQ />
      </section>

      <section id="sponsors">
        <Sponsors />
      </section>

      <section id="contact">
        <Contact />
      </section>

      {/* Back to Top Button */}
      {showButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-primary text-white rounded-full shadow-lg hover:bg-primary/90 transition-all duration-300 flex items-center justify-center text-2xl"
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
      <Footer />
    </>
  );
}
