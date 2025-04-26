'use client';

import '@/styles/globals.css';

import { ToastContainer } from 'react-toastify';

import { Layout } from '@/components/layout';

import StructuredData from '@/components/StructuredData';

import { generateOrganizationSchema } from '@/utils/strapi-seo';

// Removed unused imports and variables

// Note: We're using 'use client' because we need client-side functionality for ToastContainer,
// but our metadata will come from each individual page/route
export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Generate organization schema
  const organizationSchema = generateOrganizationSchema();

  return (
    <html lang="en">
      <body>
        {/* Structured data with organization schema */}
        <StructuredData data={organizationSchema} />
        <Layout>{children}</Layout>
        <ToastContainer />
      </body>
    </html>
  );
}
