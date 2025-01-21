import { CurrencyCode } from '@/pages-ui/make-donation/donation-form';

import { api } from '../axios';

type GetSubscriptionDetailsResponse = {
  amount: number;
  currency: CurrencyCode;
  email: string;
};

export const getSubscriptionDetails = async (
  subscriptionId: string,
  accessToken: string,
): Promise<GetSubscriptionDetailsResponse> => {
  const { data } = await api.get<GetSubscriptionDetailsResponse>(
    `/subscription/get-subscription-details/${subscriptionId}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

  return data;
};
