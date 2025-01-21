import { create } from 'zustand';

type LoadingStore = {
  isLoading: boolean;
  toggleLoading: (isLoading: boolean) => void;
};

export const useLoadingStore = create<LoadingStore>((set) => ({
  isLoading: false,
  toggleLoading: (isLoading) => {
    set({ isLoading });
  },
}));
