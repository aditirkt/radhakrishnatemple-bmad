import RegistrationPageClient from './page.client';

import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';

import { metadata } from './page.server';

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
