import { PaymentService } from '@/pages-ui/make-donation/donation-form/types';

import { api } from '../axios';

export type DonationParams = {
  currency: string;
  contactDetails: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    email: string;
  };
  amount: number;
  coverFees: boolean;
  paymentService: PaymentService;
  comment?: string;
  consentToContact?: boolean;
  senderEmail?: string;
};

export const createDonation = async (params: DonationParams, token: string | null) => {
  const config = token
    ? {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    : undefined;

  return api.post<{
    clientSecret: string;
    approvalUrl: string;
  }>('/payment/create-donation-payment', params, config);
};
