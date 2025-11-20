import Script from 'next/script';

import { metadata, faqSchema, eventSchema } from './page.server';
import PageClient from './page.client';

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
