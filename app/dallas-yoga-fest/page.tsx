'use client';

import { useEffect } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from '@/pages-ui/layout/Navbar';
import HeroSection from '@/pages-ui/dallas-yoga-fest/HeroSection';
import Footer from '@/pages-ui/layout/Footer';
import DescriptionSection from '@/pages-ui/dallas-yoga-fest/DescriptionSection';
import HighlightsSection from '@/pages-ui/dallas-yoga-fest/Highlights';
import DaySchedule from '@/pages-ui/dallas-yoga-fest/ScheduleSection';
import SponsorsSection from '@/pages-ui/layout/Sponsors';

export default function Home() {
  // Initialize AOS in useEffect to ensure it only runs on the client side
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <Navbar />
      <HeroSection />
      <DescriptionSection />
      <HighlightsSection />
      <DaySchedule />
      <SponsorsSection />
      <Footer />
    </>
  );
}
