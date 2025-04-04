import { Suspense } from 'react';

import { DonationForm } from '@/pages-ui/make-donation/donation-form';
import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';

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
