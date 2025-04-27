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
import RegistrationForm from '@/pages-ui/dallas-yoga-fest/Registration';
import Sponsorship from '@/pages-ui/dallas-yoga-fest/sponsorship';
import Gallery from '@/pages-ui/dallas-yoga-fest/Gallery';
import VendorsLinksSection from '@/pages-ui/dallas-yoga-fest/Vendors';
import ExperienceDYFSection from '@/pages-ui/dallas-yoga-fest/ExperienceDYF';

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
      <Sponsorship />
      <RegistrationForm />
      <Gallery />
      <ExperienceDYFSection />
      <VendorsLinksSection />
      <SponsorsSection />
      <Footer />
    </>
  );
}
