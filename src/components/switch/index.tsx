import { FC } from 'react';

import { cn } from '@/utils/tailwind';
import { CurrencyCode } from '@/pages-ui/make-donation/donation-form';

type SwitchProps = {
  values: string[];
  currentValue: string;
  toggleValue: (type: unknown) => void;
  disabled?: boolean;
  isCurrencyTab?: boolean;
};

export const Switch: FC<SwitchProps> = ({ values, currentValue, toggleValue, disabled, isCurrencyTab }) => {
  return (
    <div
      className={cn(
        'relative flex flex-row cursor-pointer items-center gap-3 sm:gap-0  rounded-full sm:border sm:border-warm-gray p-px',
        disabled && 'pointer-events-none',
      )}
      id="step-container"
    >
      {values.map((value) => (
        <div
          key={value}
          onClick={() => !disabled && toggleValue(value)}
          className={cn(
            'flex w-full grow rounded-full items-center justify-center py-2.5',
            currentValue === value ? 'bg-beige ' : 'sm:border-0 border border-warm-gray bg-white hover:bg-light-beige',
            isCurrencyTab ? 'uppercase px-2.5 md:px-5' : 'sm:min-w-[215px]',
          )}
        >
          <span
            className={cn('font-satoshi-medium text-base', currentValue === value ? 'text-heading' : 'text-[#948C80]')}
          >
            {isCurrencyTab && ((value as CurrencyCode) === CurrencyCode.USD ? '$' : '₹')}
            {value}
          </span>
        </div>
      ))}
    </div>
  );
};
