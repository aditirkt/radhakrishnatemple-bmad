'use client';

import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import MediaHeroSection from '@/pages-ui/media/HeroSection';
import MediaNavigation from '@/pages-ui/media/MediaNavigation';
import PrintMediaSection from '@/pages-ui/media/PrintMediaSection';
import OnlineMediaSection from '@/pages-ui/media/OnlineMediaSection';
import PressReleasesSection from '@/pages-ui/media/PressReleasesSection';

export default function MediaPageClient() {
  const [activeTab, setActiveTab] = useState<'print' | 'online' | 'press'>('print');

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'print':
        return <PrintMediaSection />;
      case 'online':
        return <OnlineMediaSection />;
      case 'press':
        return <PressReleasesSection />;
      default:
        return <PrintMediaSection />;
    }
  };

  return (
    <>
      <MediaHeroSection />
      <MediaNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
      {renderActiveSection()}
    </>
  );
}
