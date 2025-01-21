'use client';

import { FC, ReactNode } from 'react';
import { PT_Serif } from 'next/font/google';

import { AuthLayout } from './auth-layout/auth-layout';
import { Header } from './header';

const ptSerif = PT_Serif({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-ptserif',
});

export const Layout: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <div className={`${ptSerif.className} ${ptSerif.variable} relative flex min-h-screen flex-col font-sans`}>
      <AuthLayout>
        <Header />
        {children}
      </AuthLayout>
    </div>
  );
};
