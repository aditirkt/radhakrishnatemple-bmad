import { Suspense } from 'react';

import { Metadata } from 'next';

import { createPageMetadata } from '@/utils/strapi-seo';
import { getDynamicSiteConfig } from '@/utils/dynamic-config';

import { DonationForm } from '@/pages-ui/make-donation/donation-form';

import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';

// Generate metadata for the donation page
export function generateMetadata(): Metadata {
  // Get dynamic site config for this page
  const dynamicConfig = getDynamicSiteConfig('/make-donation');

  return createPageMetadata({
    title: 'Make a Donation',
    description:
      'Support Radha Krishna Temple Dallas with your generous donation. Your contribution helps us maintain our spiritual services and community programs.',
    keywords: ['donate', 'donation', 'support temple', 'charity', 'temple donation'],
    canonical: '/make-donation',
    // Use the dynamic config for image
    image: dynamicConfig.defaultOgImage,
  });
}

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
