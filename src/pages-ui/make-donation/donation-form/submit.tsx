import { FC } from 'react';

import Link from 'next/link';

import { Button } from '@/components/button/button';

import { formatPrice } from '@/utils/format-price';

import { transformedBillingOptions } from '@/utils/constants/billing-options';

import { BillingPeriod, DonationFormValues } from './types';

import { CurrencyCode, DonateTypes } from '.';

type SubmitProps = Pick<DonationFormValues, 'amount' | 'consentToContact' | 'coverFees'> & {
  onSubmit: () => void;
  loading: boolean;
  donateType: DonateTypes;
  billingPeriod: BillingPeriod;
  currentCurrency: CurrencyCode;
};

export const Submit: FC<SubmitProps> = ({ amount, donateType, billingPeriod, loading, onSubmit, currentCurrency }) => {
  return (
    <div>
      <div className="mb-6 flex flex-col">
        <span className="font-satoshi-medium text-sm leading-6 text-primary-light">
          {donateType === DonateTypes.ONE_TIME
            ? 'One time donation'
            : `Recurring ${transformedBillingOptions[billingPeriod].toLowerCase()}`}
        </span>
        <span className="font-satoshi-bold text-[32px] leading-10 text-heading">
          {formatPrice(isNaN(Number(amount)) ? 0 : Number(amount), currentCurrency)}
        </span>
      </div>

      <Button
        type="button"
        onClick={onSubmit}
        variant="contained"
        color="primary"
        text={loading ? 'Processing...' : 'Donate'}
        full
        disabled={loading}
      />
      <p className="mt-3 text-center font-satoshi-medium text-xs text-primary-light">
        By clicking the donation button, I agree to the{' '}
        <Link
          className="text-primary-text underline underline-offset-[3px] hover:text-primary-light"
          href="/terms"
          target="_blank"
        >
          Terms of Service
        </Link>{' '}
        and{' '}
        <Link
          className="text-primary-text underline underline-offset-[3px] hover:text-primary-light"
          href="/privacy"
          target="_blank"
        >
          Privacy Policy
        </Link>
      </p>
    </div>
  );
};
