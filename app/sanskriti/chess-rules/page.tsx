import { Metadata } from 'next';

import PageClient from './page.client';

export const metadata: Metadata = {
  title: 'Chess Rules - Sanskriti RKT 2026 | Radha Krishna Temple of Dallas',
  description: 'View the rules and regulations for the Chess Contest at Sanskriti RKT 2026.',
  alternates: {
    canonical: 'https://www.radhakrishnatemple.net/sanskriti/chess-rules',
  },
};

export default function Page() {
  return <PageClient />;
}
