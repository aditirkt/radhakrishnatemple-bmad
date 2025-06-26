import { FC } from 'react';

import { Elements } from '@stripe/react-stripe-js';
import { type StripeElementsOptions, loadStripe } from '@stripe/stripe-js';

import { DonationFormValues } from './types';
import { CheckoutForm } from './checkout-form';
import { CurrencyCode } from './step-container';

export type PaymentProps = {
  clientSecret: string | null;
  stepForward: () => void;
  className?: string;
  currency?: CurrencyCode;
} & Omit<DonationFormValues, 'PAN' | 'consentToContact' | 'comment' | 'coverFees' | 'contact'>;

export const Payment: FC<PaymentProps> = ({ clientSecret, className, currency = CurrencyCode.USD, ...rest }) => {
  if (!clientSecret) {
    return <></>;
  }

  const options: StripeElementsOptions = {
    clientSecret,
    loader: 'always',
    appearance: {
      variables: {
        borderRadius: '20px',
      },
    },
  };

  return (
    <div className={`mx-auto flex justify-center px-4 py-14 sm:max-w-[470px] ${className}`}>
      {clientSecret && (
        <Elements options={options} stripe={loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISH_KEY!)}>
          <CheckoutForm {...rest} currency={currency} />
        </Elements>
      )}
    </div>
  );
};
