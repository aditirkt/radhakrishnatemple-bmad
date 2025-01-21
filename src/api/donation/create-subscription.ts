import { PaymentService } from '@/pages-ui/make-donation/donation-form/types';

import { api } from '../axios';

export enum BillingPeriod {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  BI_WEEKLY = 'bi_weekly',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  SEMI_ANNUALLY = 'semi_annually',
  YEARLY = 'yearly',
}

export type SubscriptionParams = {
  currency: string;
  contactDetails: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    email: string;
    PAN?: string;
  };
  amount: number;
  comment?: string;
  consentToContact?: boolean;
  paymentService: PaymentService;
  billingPeriod: BillingPeriod;
};

export const createSubscription = async (params: SubscriptionParams, token: string | null) => {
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
  }>('/subscription/create-subscription', params, config);
};
