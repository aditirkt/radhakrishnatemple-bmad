//   --- app/ltp/page.tsx

import { metadata } from './page.server';

import PageClient from './page.client'; // Import client-side component

export { metadata };

export default function Page() {
  return <PageClient />; // Render the client-side component
}
