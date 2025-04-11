export enum DonationSteps {
  FORM = 'form',
  PAYMENT = 'payment',
  SUCCESS = 'success',
}

export type DonationFormValues = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  amount: string;
  comment?: string;
  consentToContact?: boolean;
  coverFees?: boolean;
  contact?: boolean;
  donationDate?: string;
};

export interface SignupsFormValues {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  comment?: string;
}

export enum BillingPeriod {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  BI_WEEKLY = 'bi_weekly',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  SEMI_ANNUALLY = 'semi_annually',
  YEARLY = 'yearly',
}

export enum PaymentService {
  STRIPE = 'stripe',
  PAYPAL = 'paypal',
}

export type HandleFormValues = (field: keyof DonationFormValues, value: string | number | boolean) => void;
