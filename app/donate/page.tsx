import { Suspense } from 'react';

import { DonationForm } from '@/pages-ui/make-donation/donation-form';

const Page = () => (
  <main className="bg-milky">
    <Suspense>
      <DonationForm />
    </Suspense>
  </main>
);
export default Page;
