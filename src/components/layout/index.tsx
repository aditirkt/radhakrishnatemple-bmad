'use client';

import { FC, ReactNode, useEffect } from 'react';
import { PT_Serif } from 'next/font/google';

import { usePathname, useRouter } from 'next/navigation';

import { useAuthStore } from '@/zustand/auth-store';

import { AuthLayout } from './auth-layout/auth-layout';
import { Header } from './header';

const ptSerif = PT_Serif({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-ptserif',
});

const protectedRoutes = ['/profile'];
const noHeaderRoutes = ['/ltp'];

export const Layout: FC<{ children: ReactNode }> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();

  const { isAuth, isLoading } = useAuthStore();

  useEffect(() => {
    if (!isLoading && !isAuth && protectedRoutes.includes(pathname)) {
      void router.push('/');
    }
  }, [isAuth, isLoading]);

  if (!isLoading && !isAuth && protectedRoutes.includes(pathname)) {
    return <></>;
  }

  return (
    <div className={`${ptSerif.className} ${ptSerif.variable} relative flex min-h-screen flex-col font-sans`}>
      <AuthLayout>
        {noHeaderRoutes.includes(pathname) ? null : <Header />}
        {children}
      </AuthLayout>
    </div>
  );
};
