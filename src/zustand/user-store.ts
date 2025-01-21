import { create } from 'zustand';

import { toast } from 'react-toastify';

import { UserAccountDetails } from '../types/user-account-details';
import { getAccountDetails, updateAccountDetails } from '../api/user-account/account-details';

import { useLoadingStore } from './loading-store';

type UserStore = {
  accountDetails: UserAccountDetails;
  setAccountDetails: (accountDetails: UserAccountDetails) => void;
  fetchAccountDetails: (accessToken: string, withAvatar?: boolean) => Promise<void>;
  updateAccountDetails: (accessToken: string, body: Omit<UserAccountDetails, 'avatarUrl'>) => Promise<void>;
  reset: () => void;
};

export const DONATION_HISTORY_LIMIT = 5;
export const EVENTS_HISTORY_LIMIT = 5;

const initialState = {
  accountDetails: {
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    avatarUrl: '',
    age: '',
    city: '',
    country: '',
    gender: '',
    state: '',
    zipCode: '',
  },
};

export const useUserStore = create<UserStore>((set, get) => ({
  ...initialState,
  setAccountDetails: (accountDetails) => {
    set({ accountDetails });
  },
  fetchAccountDetails: async (accessToken: string, withAvatar?: boolean) => {
    const toggleLoading = useLoadingStore.getState().toggleLoading;

    try {
      toggleLoading(true);
      const { data: accountDetails } = await getAccountDetails(accessToken, withAvatar);
      set({ accountDetails });
    } catch (error) {
      toast.error((error as Error).message || 'Something went wrong!');
      console.error(error);
    } finally {
      toggleLoading(false);
    }
  },
  updateAccountDetails: async (accessToken: string, body: Omit<UserAccountDetails, 'avatarUrl'>) => {
    const refetchAccountDetails = get().fetchAccountDetails;
    const toggleLoading = useLoadingStore.getState().toggleLoading;
    try {
      toggleLoading(true);
      await updateAccountDetails(accessToken, body);
      await refetchAccountDetails(accessToken, true);
    } catch (error) {
      toast.error((error as Error).message || 'Something went wrong!');
      console.error(error);
    } finally {
      toggleLoading(false);
    }
  },
  reset: () => {
    set(initialState);
  },
}));
