import { CurrencyCode } from '@/pages-ui/make-donation/donation-form';

import { api } from '../axios';

export type Transaction = {
  id: number;
  amount: number;
  currency: CurrencyCode;
  comment: string | null;
  updatedAt: string;
};

export type DonationsHistoryResponse = {
  transactions: Transaction[];
  count: number;
};
export const getDonationsHistory = (token: string, limit: number, offset?: number, sortDirection: string = 'DESC') => {
  return api.get<DonationsHistoryResponse>('/transaction/get-donations-history', {
    params: {
      limit,
      offset,
      sortDirection,
    },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
