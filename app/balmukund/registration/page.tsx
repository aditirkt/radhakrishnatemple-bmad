import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';

import { metadata } from './page.server';

import RegistrationPageClient from './page.client';

export { metadata };

export default function Page() {
  return (
    <>
      <Navbar />
      <RegistrationPageClient />
      <Footer />
    </>
  );
}
