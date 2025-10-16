'use client';

import { Suspense, useEffect } from 'react';

import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';
//import UpcomingEvents from '@/pages-ui/layout/UpcomingEvents';
import SponsorsSection from '@/pages-ui/layout/Sponsors';

import HeroBanner from '../../src/pages-ui/diwali/HeroBanner';
import Description from '../../src/pages-ui/diwali/Description';
import Highlights from '../../src/pages-ui/diwali/Highlights';
import Schedule from '../../src/pages-ui/diwali/Schedule';
import DiyaSponsor from '../../src/pages-ui/diwali/DiyaSponsor';
import Sponsorship from '../../src/pages-ui/diwali/Sponsorship';
import Registration from '../../src/pages-ui/diwali/Registration';
import Volunteer from '../../src/pages-ui/diwali/Volunteer';
import VendorSection from '../../src/pages-ui/diwali/VendorSection';
import Gallery from '../../src/pages-ui/diwali/Gallery';
import BlogSection from '../../src/pages-ui/diwali/BlogSection';
import FAQ from '../../src/pages-ui/diwali/FAQ';
import Quote from '../../src/pages-ui/diwali/Quote';

function DiwaliPageContent() {
  // Simple anchor scrolling fix
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroBanner />
      <Description />
      <Highlights />
      <Schedule />
      <Quote />
      <DiyaSponsor />
      <Sponsorship />
      <Registration />
      <Volunteer />

      <Gallery />
      <BlogSection />
      {/* <UpcomingEvents /> */}
      <VendorSection />
      <SponsorsSection event="diwali" />
      <FAQ />
      <Footer />
    </div>
  );
}

export default function DiwaliPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DiwaliPageContent />
    </Suspense>
  );
}
