import type { Metadata } from 'next';

import { ToastContainer } from 'react-toastify';

import { Marcellus } from 'next/font/google';

import '../src/styles/globals.css';
import { Layout } from '@/components/layout';

const marcellus = Marcellus({
  subsets: ['latin'],
  weight: '400', // Marcellus only has one weight
  variable: '--font-marcellus',
});

export const metadata: Metadata = {
  title: 'Radha Krishna Temple in Dallas | Hindu Temple in Dallas',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${marcellus.className}`}>
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MS9DCSK');
          `,
          }}
        />
      </head>
      <body className="antialiased">
        <Layout>{children}</Layout>
        <ToastContainer />
      </body>
    </html>
  );
}
