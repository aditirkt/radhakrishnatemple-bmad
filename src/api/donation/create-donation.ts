import { PaymentService } from '@/pages-ui/make-donation/donation-form/types';

import { CurrencyCode } from '@/pages-ui/make-donation/donation-form';

import { api } from '../axios';

export interface DonationParams {
  contactDetails: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    email: string;
  };
  amount: number;
  currency: CurrencyCode;
  comment?: string;
  consentToContact?: boolean;
  paymentService: PaymentService;
  coverFees: boolean;
  senderEmail: string;
  donationDate?: string; // Add this field
}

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
