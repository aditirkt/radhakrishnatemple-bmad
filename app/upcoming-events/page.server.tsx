// app/upcoming-events/page.server.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Radha Krishna Temple Events Calendar | Stay Updated on Festive & Spiritual Events',
  description:
    'Discover all upcoming spiritual and cultural events at the Radha Krishna Temple of Dallas. Join us for vibrant festivals, discourses, and devotional gatherings.',
  openGraph: {
    title: 'Radha Krishna Temple Events Calendar | Stay Updated on Festive & Spiritual Events',
    description:
      'Discover all upcoming spiritual and cultural events at the Radha Krishna Temple of Dallas. Join us for vibrant festivals, discourses, and devotional gatherings.',
    url: 'https://www.radhakrishnatemple.net/upcoming-events',
    siteName: 'Radha Krishna Temple',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Radha Krishna Temple Events Calendar',
    description: 'Discover all upcoming spiritual and cultural events at the Radha Krishna Temple of Dallas.',
  },
  alternates: {
    canonical: `https://radhakrishnatemple.net/upcoming-events`,
  },
};

export default function PageServer() {
  return null;
}
