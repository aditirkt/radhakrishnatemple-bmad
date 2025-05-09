'use client';

import { useEffect } from 'react';
import Head from 'next/head';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from '@/pages-ui/layout/Navbar';
import Tabs from '@/pages-ui/upcoming-events/UpcomingEvents';
import HeroSection from '@/pages-ui/upcoming-events/HeroSection';
import Footer from '@/pages-ui/layout/Footer';

export default function Home() {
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
