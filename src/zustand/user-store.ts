import { create } from 'zustand';

import { toast } from 'react-toastify';

import { DonationsHistoryResponse, getDonationsHistory, Transaction } from '@/api/donation/donations-history';

import { UserAccountDetails } from '../types/user-account-details';
import { getAccountDetails, updateAccountDetails } from '../api/user-account/account-details';

import { useLoadingStore } from './loading-store';
import { useAuthStore } from './auth-store';

type UserStore = {
  accountDetails: UserAccountDetails;
  setAccountDetails: (accountDetails: UserAccountDetails) => void;
  fetchAccountDetails: (accessToken: string, withAvatar?: boolean) => Promise<void>;
  updateAccountDetails: (accessToken: string, body: Omit<UserAccountDetails, 'avatarUrl'>) => Promise<void>;
  donationHistory: DonationsHistoryResponse;
  fetchDonationHistory: (limit: number, offset?: number, refetch?: boolean) => void;
  donationHistoryOffset: number;
  sortDonationHistory: (sortDirection: 'ASC' | 'DESC') => void;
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
  donationHistory: {
    transactions: [],
    count: 0,
  },
  donationHistoryOffset: 0,
};

export const useUserStore = create<UserStore>((set, get) => ({
  ...initialState,
  setAccountDetails: (accountDetails) => {
    set({ accountDetails });
  },
  fetchAccountDetails: async (accessToken: string, withAvatar?: boolean) => {
    const toggleLoading = useLoadingStore.getState().toggleLoading;

    // Check if access token is provided
    if (!accessToken) {
      console.warn('No access token provided for fetchAccountDetails');
      return;
    }

    try {
      toggleLoading(true);
      const { data: accountDetails } = await getAccountDetails(accessToken, withAvatar);
      set({ accountDetails });
    } catch (error) {
      console.error('Error fetching account details:', error);

      // Handle 401 Unauthorized error
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as any;
        if (axiosError.response?.status === 401) {
          console.warn('Unauthorized access - attempting token refresh');

          // Try to refresh the token
          const refreshToken = useAuthStore.getState().refreshToken;
          const newToken = await refreshToken();

          if (newToken) {
            // Retry the request with the new token
            try {
              const { data: accountDetails } = await getAccountDetails(newToken, withAvatar);
              set({ accountDetails });
              return; // Success, exit early
            } catch (retryError) {
              console.error('Retry failed after token refresh:', retryError);
            }
          }
        }
      }
    } finally {
      toggleLoading(false);
    }
  },
  updateAccountDetails: async (accessToken: string, body: Omit<UserAccountDetails, 'avatarUrl'>) => {
    const refetchAccountDetails = get().fetchAccountDetails;
    const toggleLoading = useLoadingStore.getState().toggleLoading;

    // Check if access token is provided
    if (!accessToken) {
      toast.error('Authentication required. Please sign in again.');
      return;
    }

    try {
      toggleLoading(true);
      await updateAccountDetails(accessToken, body);
      await refetchAccountDetails(accessToken, true);
    } catch (error) {
      console.error('Error updating account details:', error);

      // Handle 401 Unauthorized error
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as any;
        if (axiosError.response?.status === 401) {
          console.warn('Unauthorized access - attempting token refresh');

          // Try to refresh the token
          const refreshToken = useAuthStore.getState().refreshToken;
          const newToken = await refreshToken();

          if (newToken) {
            // Retry the request with the new token
            try {
              await updateAccountDetails(newToken, body);
              await refetchAccountDetails(newToken, true);
              return; // Success, exit early
            } catch (retryError) {
              console.error('Retry failed after token refresh:', retryError);
              toast.error('Session expired. Please sign in again.');
              return;
            }
          } else {
            toast.error('Session expired. Please sign in again.');
            return;
          }
        }
      }

      toast.error((error as Error).message || 'Something went wrong!');
    } finally {
      toggleLoading(false);
    }
  },
  fetchDonationHistory: async (limit, offset, refetch) => {
    const accessToken = useAuthStore.getState().accessToken;

    if (!accessToken) {
      return;
    }

    const toggleLoading = useLoadingStore.getState().toggleLoading;
    const transactions = get().donationHistory.transactions;
    const currentOffset = get().donationHistoryOffset;

    try {
      toggleLoading(true);
      const {
        data: { transactions: newTransactions, count },
      } = await getDonationsHistory(accessToken, limit, offset);

      const nextOffset = currentOffset + (count - transactions.length > limit ? limit : count - currentOffset);

      if (refetch) {
        set({
          donationHistory: {
            transactions: newTransactions,
            count,
          },
          donationHistoryOffset: newTransactions.length,
        });
        return;
      }

      set({
        donationHistory: {
          transactions: [...transactions, ...newTransactions],
          count,
        },
        donationHistoryOffset: nextOffset,
      });
    } catch (error) {
      console.error('Error fetching donation history:', error);

      // Handle 401 Unauthorized error
      if (error && typeof error === 'object' && 'response' in error) {
        const axiosError = error as any;
        if (axiosError.response?.status === 401) {
          console.warn('Unauthorized access - attempting token refresh');

          // Try to refresh the token
          const refreshToken = useAuthStore.getState().refreshToken;
          const newToken = await refreshToken();

          if (newToken) {
            // Retry the request with the new token
            try {
              const {
                data: { transactions: newTransactions, count },
              } = await getDonationsHistory(newToken, limit, offset);

              const nextOffset = currentOffset + (count - transactions.length > limit ? limit : count - currentOffset);

              if (refetch) {
                set({
                  donationHistory: {
                    transactions: newTransactions,
                    count,
                  },
                  donationHistoryOffset: newTransactions.length,
                });
                return;
              }

              set({
                donationHistory: {
                  transactions: [...transactions, ...newTransactions],
                  count,
                },
                donationHistoryOffset: nextOffset,
              });
              return; // Success, exit early
            } catch (retryError) {
              console.error('Retry failed after token refresh:', retryError);
            }
          }
        }
      }
    } finally {
      toggleLoading(false);
    }
  },
  sortDonationHistory: (sortDirection) => {
    const transactions = get().donationHistory.transactions;
    const count = get().donationHistory.count;

    const sortingFunction = (a: Transaction, b: Transaction) => {
      if (sortDirection === 'ASC') {
        return new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
      } else {
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
    };

    const sortedTransactions = transactions.sort(sortingFunction);

    set({
      donationHistory: {
        transactions: sortedTransactions,
        count,
      },
    });
  },
  reset: () => {
    set(initialState);
  },
}));
