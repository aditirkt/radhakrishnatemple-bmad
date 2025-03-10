'use client';
import { useEffect } from 'react';

import AOS from 'aos';

import DescriptionSection from '@/pages-ui/ltp-2025/DescriptionSection';
import FAQSection from '@/pages-ui/ltp-2025/Faq';
import Footer from '@/pages-ui/ltp-2025/Footer';
import Gallery from '@/pages-ui/ltp-2025/Gallery';
import HeroSection from '@/pages-ui/ltp-2025/HeroSection';
import ProgramHighlights from '@/pages-ui/ltp-2025/Highlights';
import Navbar from '@/pages-ui/ltp-2025/Navbar';
import RegistrationForm from '@/pages-ui/ltp-2025/Registration';
import ScheduleSection from '@/pages-ui/ltp-2025/ScheduleSection';
import SponsorsSection from '@/pages-ui/ltp-2025/Sponsors';
import Volunteer from '@/pages-ui/ltp-2025/Volunteer';
import 'aos/dist/aos.css';

export default function Home() {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <div className="bg-white50 font-marcellus">
      <Navbar />
      <HeroSection />
      <DescriptionSection />
      <ScheduleSection />
      <ProgramHighlights />
      <Gallery />
      {/* Register Section */}

      <RegistrationForm />

      <Volunteer />
      <SponsorsSection />
      <FAQSection />
      <Footer />
    </div>
  );
}
