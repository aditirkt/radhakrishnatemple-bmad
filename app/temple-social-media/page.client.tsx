'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';
import HeroSection from '@/pages-ui/temple-social-media/HeroSection';
import GallerySection from '@/pages-ui/temple-social-media/GallerySection';
import YoutubeSection from '@/pages-ui/temple-social-media/YoutubeSection';
import InstagramSection from '@/pages-ui/temple-social-media/InstagramSection';
import FacebookSection from '@/pages-ui/temple-social-media/FacebookSection';
import TwitterSection from '@/pages-ui/temple-social-media/TwitterSection';
import WhatsappSection from '@/pages-ui/temple-social-media/WhatsappSection';
import CTASection from '@/pages-ui/temple-social-media/CTASection';

import { SocialMediaSchemas } from './page.server';

export default function SocialMediaPageClient() {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      <Navbar />
      <HeroSection />
      <GallerySection />
      <YoutubeSection />
      <InstagramSection />
      <FacebookSection />
      <TwitterSection />
      <WhatsappSection />
      <GallerySection />
      <CTASection />
      <Footer />
      <SocialMediaSchemas />
    </>
  );
}
