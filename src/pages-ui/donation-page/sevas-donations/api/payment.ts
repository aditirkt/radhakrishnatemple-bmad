import { api } from './axios';

export enum PaymentService {
  STRIPE = 'stripe',
  PAYPAL = 'paypal',
}
export type SevaOpportunitiesParams = {
  contactDetails: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    email: string;
  };
  selectedSevaOpportunities: {
    sevaOpportunityId: number;
    quantity: number;
  }[];
  comment?: string;
  paymentType: PaymentService;
  slug?: string;
  currency: string;
};

export const createSevaOpportunitiesPayment = async (params: SevaOpportunitiesParams, token: string | null) => {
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
  }>('/seva-opportunities/payment', params, config);
};
