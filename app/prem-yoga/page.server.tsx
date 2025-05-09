// page.server.tsx

import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Prem Yoga - Transform Your Mind, Body, and Soul',
  description:
    'Experience the power of yoga at Prem Yoga. Join us for personalized yoga classes and wellness programs to nurture your body and mind.',
  openGraph: {
    title: 'Prem Yoga - Transform Your Mind, Body, and Soul',
    description:
      'Experience the power of yoga at Prem Yoga. Join us for personalized yoga classes and wellness programs to nurture your body and mind.',
    url: 'https://www.radhakrishnatemple.net/prem-yoga',
    siteName: 'Radha Krishna Temple',
    images: [
      {
        url: 'https://www.radhakrishnatemple.net/prem-yoga-images/namaste.JPG',
        width: 1200,
        height: 630,
        alt: 'Prem Yoga',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@RKTTemple',
    title: 'Prem Yoga - Transform Your Mind, Body, and Soul',
    description:
      'Experience the power of yoga at Prem Yoga. Join us for personalized yoga classes and wellness programs to nurture your body and mind.',
    images: 'https://www.radhakrishnatemple.net/prem-yoga-images/namaste.JPG',
  },
  alternates: {
    canonical: `https://radhakrishnatemple.net/prem-yoga`,
  },
};

export default function PageServer() {
  return null; // This file only holds the server-side logic for metadata
}
