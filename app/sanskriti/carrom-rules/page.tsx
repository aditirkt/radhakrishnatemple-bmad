import { Metadata } from 'next';

import PageClient from './page.client';

export const metadata: Metadata = {
  title: 'Carrom Rules - Sanskriti RKT 2026 | Radha Krishna Temple of Dallas',
  description: 'View the rules and regulations for the Carrom Contest at Sanskriti RKT 2026.',
  alternates: {
    canonical: 'https://www.radhakrishnatemple.net/sanskriti/carrom-rules',
  },
};

export default function Page() {
  return <PageClient />;
}
