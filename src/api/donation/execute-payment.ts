import { CurrencyCode } from '@/pages-ui/make-donation/donation-form';

import { api } from '../axios';

type ExecutePaymentResponse = {
  amount: number;
  currency: CurrencyCode;
};

export const executePayment = async (paymentId: string, payerId: string): Promise<ExecutePaymentResponse> => {
  const { data } = await api.post<ExecutePaymentResponse>('/paypal/execute-payment', {
    paymentId,
    payerId,
  });

  return data;
};
