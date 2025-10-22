import { Suspense } from 'react';

import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';
import MediaPageClient from './page.client';

import { getPageMetadata } from '@/utils/metatags';

export const metadata = getPageMetadata({
  title: 'Media - Radha Krishna Temple Dallas',
  description: 'Explore our media coverage, press releases, and news articles about Radha Krishna Temple Dallas.',
  slug: 'media',
  image: '/images/media-cover.jpg',
  keywords: ['media', 'press', 'news', 'Radha Krishna Temple', 'Dallas', 'coverage'],
});

const Page = () => (
  <main className="bg-white50">
    <Suspense>
      <Navbar />
      <MediaPageClient />
      <Footer />
    </Suspense>
  </main>
);

export default Page;
