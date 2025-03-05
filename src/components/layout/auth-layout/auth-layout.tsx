'use client';

import { FC, ReactNode, useEffect } from 'react';

import { createClient } from '@/utils/supabase/client';
import { useAuthStore } from '@/zustand/auth-store';
import { ModalViews, useModalStore } from '@/zustand/modal-store';

type AuthLayoutProps = {
  children: ReactNode;
};

export const AuthLayout: FC<AuthLayoutProps> = ({ children }) => {
  const supabase = createClient();
  const setAuth = useAuthStore((state) => state.setAuth);
  const handleModalOpen = useModalStore((state) => state.handleModalOpen);
  const view = useModalStore((state) => state.view);

  useEffect(() => {
    const {
      data: { subscription: authListener },
    } = supabase.auth.onAuthStateChange((_, session) => {
      setAuth(!!session?.user, session?.access_token);
      console.log(session, 'session');

      if (session?.user && view === ModalViews.SIGN_IN) {
        handleModalOpen(false);
      }
    });

    return () => {
      authListener?.unsubscribe();
    };
  }, []);

  return children;
};
