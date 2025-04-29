import type { Metadata } from 'next';

import { ToastContainer } from 'react-toastify';

import '../src/styles/globals.css';
import { Layout } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Radha Krishna Temple in Dallas | Hindu Temple in Dallas',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Layout>{children}</Layout>
        <ToastContainer />
      </body>
    </html>
  );
}
