'use client';

import Link from 'next/link';

import Navbar from '@/pages-ui/layout/Navbar';
import Footer from '@/pages-ui/layout/Footer';

interface EventNotFoundProps {
  eventSlug: string;
  error?: string;
}

export default function EventNotFound({ eventSlug, error }: EventNotFoundProps) {
  return (
    <div className="font-marcellus bg-white50">
      <Navbar />
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="mx-auto max-w-md px-4 py-12 text-center">
          <h1 className="mb-6 text-3xl font-bold text-orange-600 md:text-4xl">Event Not Found</h1>
          {error ? (
            <p className="mb-4 text-lg text-red-600">{error}</p>
          ) : (
            <p className="mb-4 text-lg">We couldn&apos;t find an event with the name &quot;{eventSlug}&quot;.</p>
          )}
          <p className="mb-8 text-gray-600">The event might have been removed, renamed, or never existed.</p>
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block rounded-md bg-orange-500 px-6 py-3 text-white transition-colors hover:bg-orange-600"
            >
              Return to Homepage
            </Link>
            <p className="mt-4 text-sm text-gray-500">
              If you believe this is an error, please contact us at{' '}
              <a href="mailto:info@radhakrishnatemple.net" className="text-orange-500 underline">
                info@radhakrishnatemple.net
              </a>
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
