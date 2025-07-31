import { create } from 'zustand';

import { createClient } from '../utils/supabase/client';

import { useUserStore } from './user-store';

type AuthStore = {
  isAuth: boolean;
  isLoading: boolean;
  accessToken: string | null;
  setAuth: (isAuth: boolean, accessToken?: string) => void;
  signOut: () => void;
};

const supabase = createClient();

export const useAuthStore = create<AuthStore>((set) => ({
  isAuth: false,
  isLoading: true,
  accessToken: null,
  setAuth: (isAuth: boolean, accessToken?: string) => {
    set({ isAuth });
    set({ isLoading: false });
    set({ accessToken: accessToken });
  },
  signOut: () => {
    void supabase.auth.signOut();
    useUserStore.getState().reset();
  },
}));
