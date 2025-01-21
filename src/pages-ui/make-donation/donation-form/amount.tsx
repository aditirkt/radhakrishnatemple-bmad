import { FC } from 'react';

import { cn } from '@/utils/tailwind';
import { Input } from '@/components/input/input';
import { formatPrice } from '@/utils/format-price';
import { BillingPeriod } from '@/api/donation/create-subscription';
import { Switch } from '@/components/switch';
import { transformedBillingOptions } from '@/utils/constants/billing-options';
import { Select } from '@/components/select';

import { ValidationErrors } from './validation';
import { DonationFormValues, HandleFormValues } from './types';

import { CurrencyCode, DonateTypes } from '.';

export type AmountProps = {
  amount: DonationFormValues['amount'];
  error: ValidationErrors['amount'];
  handleFormValues: HandleFormValues;
  donateType: DonateTypes;
  billingPeriod: BillingPeriod;
  handleBillingPeriod: (option: BillingPeriod) => void;
  currentCurrency: CurrencyCode;
  setCurrentCurrency: (currentCurrency: CurrencyCode) => void;
};

const billingOptions = Object.values(BillingPeriod);

export const Amount: FC<AmountProps> = ({
  amount,
  handleFormValues,
  error,
  donateType,
  billingPeriod,
  handleBillingPeriod,
  currentCurrency,
  setCurrentCurrency,
}) => {
  const currencyTypes = [CurrencyCode.USD, CurrencyCode.INR];
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-nowrap font-ptserif text-2xl font-bold text-heading">Choose amount</h3>
        <Switch
          isCurrencyTab
          currentValue={currentCurrency}
          values={currencyTypes}
          toggleValue={(type) => setCurrentCurrency(type as CurrencyCode)}
        />
      </div>

      <AmountPicker amount={amount} handleFormValues={handleFormValues} currentCurrency={currentCurrency} />
      <div className="mb-5 w-full text-center">
        <span
          className="relative block w-full
        font-satoshi-medium text-xs text-primary-light before:absolute before:right-0 before:top-1/2
        before:h-px before:w-[47%] before:rounded-full before:bg-warm-gray
        after:absolute after:left-0 after:top-1/2 after:h-px
        after:w-[47%] after:rounded-full after:bg-warm-gray 
        "
        >
          OR
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">Enter a Custom Amount</span>
        <Input
          placeholder="Type an amount"
          type="number"
          value={amount}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFormValues('amount', e.target.value)}
        />
        <span className="ml-3 font-satoshi-medium text-sm text-red-500">{error}</span>
      </div>
      {donateType === DonateTypes.RECURRING && (
        <div className="mt-4 flex flex-col gap-1">
          <span className="ml-5 font-satoshi-medium text-sm leading-6 text-heading">
            How often would you like to donate?
          </span>
          <Select
            options={billingOptions}
            currentOption={billingPeriod}
            handler={handleBillingPeriod}
            transformObj={transformedBillingOptions}
            type="billingPeriod"
          />
        </div>
      )}
    </div>
  );
};

const predefinedAmounts = {
  usd: ['10', '25', '50', '100'],
  inr: ['100', '500', '1000', '5000'],
};

const AmountPicker: FC<Pick<AmountProps, 'amount' | 'handleFormValues' | 'currentCurrency'>> = ({
  amount,
  handleFormValues,
  currentCurrency,
}) => {
  return (
    <div className="mb-5 grid grid-cols-4 rounded-full border border-warm-gray p-px">
      {predefinedAmounts[currentCurrency].map((amountValue) => (
        <div
          key={amountValue}
          onClick={() => handleFormValues('amount', amountValue)}
          className={cn(
            'rounded-full text-base font-satoshi-medium py-2.5 text-center cursor-pointer',
            Number(amountValue) === Number(amount)
              ? 'bg-beige text-heading'
              : 'bg-white text-primary-light hover:bg-light-beige',
          )}
        >
          {formatPrice(Number(amountValue), currentCurrency)}
        </div>
      ))}
    </div>
  );
};
