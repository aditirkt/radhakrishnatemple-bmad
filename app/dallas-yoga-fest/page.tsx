import PageServer, { metadata } from './page.server'; // Import server-side metadata
import PageClient from './page.client'; // Import client-side component

export { metadata };

export default function Page() {
  return <PageClient />; // Render the client-side component
}
