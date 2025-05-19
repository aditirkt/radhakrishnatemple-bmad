import React from 'react';

import HealthFair from '@/pages-ui/dallas-yoga-fest/HealthFair';
import Navbar from '@/pages-ui/layout/Navbar';

export const metadata = {
  title: 'Health Fair & Blood Drive | Dallas Yoga Fest 2025',
  description:
    'Join us for a FREE community health fair at Dallas Yoga Fest 2025. Get free health screenings, participate in a blood drive, and attend CPR training sessions.',
  keywords: [
    'Health Fair',
    'Blood Drive',
    'Dallas Yoga Fest',
    'Free Health Screenings',
    'Community Wellness',
    'Carter BloodCare',
    'CPR Training',
  ],
};

export default function HealthFairPage() {
  return (
    <>
      <Navbar />
      <HealthFair />
    </>
  );
}
