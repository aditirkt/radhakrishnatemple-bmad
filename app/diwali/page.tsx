import { metadata, faqSchema, eventSchema } from './page.server';
import Script from 'next/script';

import PageClient from './page.client'; // Import client-side component

export { metadata };

export default function Page() {
  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <Script
        id="event-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventSchema),
        }}
      />
      <PageClient />
    </>
  );
}
