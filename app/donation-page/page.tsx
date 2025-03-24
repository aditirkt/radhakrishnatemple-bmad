'use client';

import { useEffect } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';

import Sponsorship from '@/pages-ui/donation-page/sponsorship';
import Navbar from '@/pages-ui/donation-page/Navbar';
import Footer from '@/pages-ui/donation-page/Footer';

export default function Home() {
  // Initialize AOS in useEffect to ensure it only runs on the client side
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <Navbar />
      <Sponsorship />
      <Footer />
    </>
  );
}
