import { Metadata } from 'next';

import PageClient from './page.client';

export const metadata: Metadata = {
  title: 'Sanskriti Rules - All Contest Rules | Radha Krishna Temple of Dallas',
  description: 'View all contest rules and regulations for Sanskriti RKT 2026 at Radha Krishna Temple of Dallas.',
  alternates: {
    canonical: 'https://www.radhakrishnatemple.net/sanskriti/all-rules',
  },
};

export default function Page() {
  return <PageClient />;
}
