// app/prem-yoga/page.server.tsx
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Join us in embracing yoga as a way of life at Radha Krishna Temple, Dallas.',
  description:
    'Nourish your body, uplift your spirit, and align with your higher purpose through yoga. Discover the joy of mindful living and start your transformative journey today!',
  openGraph: {
    title: 'Join us in embracing yoga as a way of life at Radha Krishna Temple, Dallas.',
    description:
      'Nourish your body, uplift your spirit, and align with your higher purpose through yoga. Discover the joy of mindful living and start your transformative journey today!',
    url: 'https://www.radhakrishnatemple.net/prem-yoga',
    siteName: 'Radha Krishna Temple',
    images: [
      {
        url: 'https://www.radhakrishnatemple.net/dallas-yoga-fest/sketch-yoga.webp',
        width: 1200,
        height: 630,
        alt: 'Prem Yoga 2025',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prem Yoga 2025 | Radha Krishna Temple',
    description:
      'Nourish your body, uplift your spirit, and align with your higher purpose through yoga. Discover the joy of mindful living!',
  },
  keywords: [
    'Prem Yoga in dallas',
    'Prem Yoga 2025 in dallas',
    'Online Prem Yoga in dallas',
    'Online Prem Yoga 2025 in dallas',
    'Yoga 2025 in dallas',
    'Online Yoga in dallas',
  ],
};

export default function PageServer() {
  return null;
}
