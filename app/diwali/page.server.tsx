import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Diwali Mahotsav 2025 - Radha Krishna Temple of Dallas',
  description:
    'Join us for Diwali Mahotsav 2025 - A grand celebration of lights, devotion, and festivities from October 17-21, 2025. Featuring 11,111 diya lighting, traditional poojas, cultural programs, fireworks, and community celebrations.',
  keywords:
    'Diwali, Diwali Mahotsav, Festival of Lights, Radha Krishna Temple, Dallas, Hindu festival, Lakshmi Pooja, cultural programs, community celebration',
  openGraph: {
    title: 'Diwali Mahotsav 2025 - Radha Krishna Temple of Dallas',
    description:
      'Join us for Diwali Mahotsav 2025 - A grand celebration of lights, devotion, and festivities from October 17-21, 2025.',
    type: 'website',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/diwali-og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Diwali Mahotsav 2025 at Radha Krishna Temple of Dallas',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Diwali Mahotsav 2025 - Radha Krishna Temple of Dallas',
    description:
      'Join us for Diwali Mahotsav 2025 - A grand celebration of lights, devotion, and festivities from October 17-21, 2025.',
    images: [`${process.env.NEXT_PUBLIC_IMAGE_URL}/diwali/diwali-og-image.jpg`],
  },
  alternates: {
    canonical: 'https://www.radhakrishnatemple.net/diwali',
  },
};
