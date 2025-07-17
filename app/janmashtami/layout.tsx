import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Janmasthami Celebrations 2025 | Radha Krishna Temple Dallas',
  description:
    "Celebrate Krishna Janmashtami 2025, Aug 14–17 at Radha Krishna Temple Dallas! Enjoy Dahi Handi, Abhishek, Midnight Aarti, Krishna Leelas, Live Kirtans, Satsang & kids' fun!",
  keywords:
    'Janmasthmi, Janamastami, Janmastmi, Janamastmi, Krishna Janmastami, Janmastami, Janamashtami, Janmastmi, Janmashtami 2025, Krishna Janmashtami 2025, Janmashtami Puja vidhi, Janmasthami, How to celebrate Janmashtami at home, Janmashtami 2025 in Dallas, Lord Krishna, cultural programs, bhajans, kids activities, fancy dress competition, temple events, Dahi Handi, Abhishek, Midnight Aarti, Krishna Leelas, Live Kirtans, Satsang',
  openGraph: {
    title: 'Janmasthami Celebrations 2025 | Radha Krishna Temple Dallas',
    description:
      "Celebrate Krishna Janmashtami 2025, Aug 14–17 at Radha Krishna Temple Dallas! Enjoy Dahi Handi, Abhishek, Midnight Aarti, Krishna Leelas, Live Kirtans, Satsang & kids' fun!",
    images: ['/janmashtami/banner.jpeg'],
    type: 'website',
    url: 'https://www.radhakrishnatemple.net/janmashtami',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Janmasthami Celebrations 2025 | Radha Krishna Temple Dallas',
    description: 'Celebrate Krishna Janmashtami 2025, Aug 14–17 at Radha Krishna Temple Dallas!',
    images: ['/janmashtami/banner.jpeg'],
  },
  alternates: {
    canonical: 'https://www.radhakrishnatemple.net/janmashtami',
  },
};

export default function JanmashtamiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
