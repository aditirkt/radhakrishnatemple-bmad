import { Suspense } from 'react';

import { DonationForm } from '@/pages-ui/make-donation/donation-form';
import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';

import { getPageMetadata } from '@/utils/metatags';

export const metadata = getPageMetadata({
  title: 'Make a Donation',
  description: 'Support Radhakrishna Temple by donating towards various causes.',
  slug: 'make-donation',
  image: '/images/donation.jpg',
  keywords: ['donation', 'Radhakrishna Temple', 'support', 'charity'],
});

const Page = () => (
  <main className="bg-white50">
    <Suspense>
      <Navbar />
      <DonationForm />
      <Footer />
    </Suspense>
  </main>
);
export default Page;
