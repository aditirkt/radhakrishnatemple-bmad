import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Janmashtami 2025 - Celebrate Lord Krishna's Birth | Radha Krishna Temple",
  description:
    'Join us for Janmashtami 2025 celebrations from August 14-17. Experience cultural programs, bhajans, kids activities, fancy dress competition, and more. Register now!',
  keywords:
    'Janmashtami 2025, Lord Krishna, cultural programs, bhajans, kids activities, fancy dress competition, temple events',
  openGraph: {
    title: "Janmashtami 2025 - Celebrate Lord Krishna's Birth",
    description:
      'Join us for Janmashtami 2025 celebrations from August 14-17. Experience cultural programs, bhajans, kids activities, and more.',
    images: ['/janmashtami/banner.jpeg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Janmashtami 2025 - Celebrate Lord Krishna's Birth",
    description: 'Join us for Janmashtami 2025 celebrations from August 14-17.',
    images: ['/janmashtami/banner.jpeg'],
  },
};

export default function JanmashtamiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
