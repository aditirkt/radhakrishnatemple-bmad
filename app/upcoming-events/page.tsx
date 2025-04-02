'use client';

import { useEffect } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from '@/pages-ui/layout/Navbar';
import Tabs from '@/pages-ui/upcoming-events/UpcomingEvents';
import HeroSection from '@/pages-ui/upcoming-events//HeroSection';
import Footer from '@/pages-ui/layout/Footer';

export default function Home() {
  // Initialize AOS in useEffect to ensure it only runs on the client side
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <Navbar />
      <HeroSection />
      <Tabs />
      <Footer />
    </>
  );
}
