import { Metadata } from 'next';

import { Suspense } from 'react';

import { DonationForm } from '@/pages-ui/make-donation/donation-form';

export const metadata: Metadata = {
  title: 'Donations | JKYog',
  description:
    "Support JKYog's mission with your donation today to spread joy, knowledge, and yoga teachings globally, empowering positive change worldwide.",
  openGraph: {
    title: 'Donations | JKYog',
    description:
      "Support JKYog's mission with your donation today to spread joy, knowledge, and yoga teachings globally, empowering positive change worldwide.",
  },
};

const Page = () => (
  <main className="bg-milky">
    <Suspense>
      <DonationForm />
    </Suspense>
  </main>
);
export default Page;
