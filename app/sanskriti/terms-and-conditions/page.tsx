import { Metadata } from 'next';

import PageClient from './page.client';

export const metadata: Metadata = {
  title: 'Terms and Conditions - Sanskriti RKT 2026 | Radha Krishna Temple of Dallas',
  description: 'Read the terms and conditions for participating in Sanskriti RKT 2026 contests.',
  alternates: {
    canonical: 'https://www.radhakrishnatemple.net/sanskriti/terms-and-conditions',
  },
};

export default function Page() {
  return <PageClient />;
}
