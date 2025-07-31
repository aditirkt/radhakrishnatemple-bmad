import { create } from 'zustand';

import { createClient } from '../utils/supabase/client';

import { useUserStore } from './user-store';

type AuthStore = {
  isAuth: boolean;
  isLoading: boolean;
  accessToken: string | null;
  setAuth: (isAuth: boolean, accessToken?: string) => void;
  signOut: () => void;
  refreshToken: () => Promise<string | null>;
};

const supabase = createClient();

export const useAuthStore = create<AuthStore>((set, get) => ({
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
  refreshToken: async () => {
    try {
      const { data, error } = await supabase.auth.refreshSession();
      if (error) throw error;

      if (data.session?.access_token) {
        set({ accessToken: data.session.access_token });
        return data.session.access_token;
      }
      return null;
    } catch (error) {
      console.error('Error refreshing token:', error);
      // If refresh fails, sign out the user
      get().signOut();
      return null;
    }
  },
}));
