import { metadata } from './page.server';
import PageClient from './page.client';

export { metadata };

export default function Page() {
  return <PageClient />;
}
