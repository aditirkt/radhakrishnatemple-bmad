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
    <div className="bg-white50 font-marcellus">
      <Navbar />
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="max-w-md mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-6 text-orange-600">Event Not Found</h1>

          {error ? (
            <p className="text-lg mb-4 text-red-600">{error}</p>
          ) : (
            <p className="text-lg mb-4">We couldn't find an event with the name "{eventSlug}".</p>
          )}

          <p className="mb-8 text-gray-600">The event might have been removed, renamed, or never existed.</p>

          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors"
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
