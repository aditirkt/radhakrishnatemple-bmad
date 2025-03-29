'use client';
import { useEffect } from 'react';

import AOS from 'aos';

import Navbar from '@/pages-ui/layout/Navbar';

import HeroSection from '@/pages-ui/prem-yoga/HeroSection';
import DescriptionSection from '@/pages-ui/prem-yoga/DescriptionSection';
import WeeklySchedule from '@/pages-ui/prem-yoga/ScheduleSection';
import { YogaWellnessHighlights } from '@/pages-ui/prem-yoga/OfferingsSection';
import { YogaScheduleWidget } from '@/pages-ui/prem-yoga/WellnessApp';
import MembershipSection from '@/pages-ui/prem-yoga/MembershipSection';
import TestimonialSection from '@/pages-ui/prem-yoga/TestimonialsSection';
import TeamSection from '@/pages-ui/prem-yoga/TeamSection';
import YoutubeLinks from '@/pages-ui/prem-yoga/VideoSection';
import SocialMediaSection from '@/pages-ui/prem-yoga/SocialSection';

import Footer from '@/pages-ui/layout/Footer';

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
      <WeeklySchedule />
      <YogaWellnessHighlights />
      <YogaScheduleWidget />
      <MembershipSection />
      <TeamSection />
      <TestimonialSection />
      <YoutubeLinks />
      <SocialMediaSection />
      <Footer />
    </div>
  );
}
