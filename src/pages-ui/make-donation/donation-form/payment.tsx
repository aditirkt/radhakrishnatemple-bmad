import { FC } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { type StripeElementsOptions, loadStripe } from '@stripe/stripe-js';

import { cn } from '@/utils/tailwind';

import { DonationFormValues } from './types';
import { CheckoutForm } from './checkout-form';

import { CurrencyCode } from '.';

export type PaymentProps = {
  clientSecret: string | null;
  stepForward: () => void;
  className?: string;
  currency?: CurrencyCode;
  donationDate?: string; // Explicitly add donationDate to props
} & Omit<DonationFormValues, 'PAN' | 'consentToContact' | 'comment' | 'coverFees' | 'contact'>;

export const Payment: FC<PaymentProps> = ({
  clientSecret,
  className,
  donationDate, // Explicitly destructure it
  ...rest
}) => {
  if (!clientSecret) {
    return <></>;
  }
  // Debug the date being passed
  console.log('Payment component donationDate:', donationDate);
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
    <div className={cn('mx-auto flex w-full justify-center px-4 py-14 sm:max-w-[470px]', className)}>
      {clientSecret && (
        <Elements options={options} stripe={loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISH_KEY!)}>
          <CheckoutForm
            {...rest}
            donationDate={donationDate} // Explicitly pass donationDate
          />
        </Elements>
      )}
    </div>
  );
};
