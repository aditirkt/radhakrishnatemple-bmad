import { metadata } from './page.server';

import RegistrationPageClient from './page.client';

import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';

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
