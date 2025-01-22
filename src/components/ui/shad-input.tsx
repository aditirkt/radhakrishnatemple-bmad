import * as React from 'react';

import { cn } from '@/utils/tailwind';

const ShadInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex justify-between rounded-[56px] border border-dark-beige bg-white py-3 pl-5 pr-2 font-satoshi-regular placeholder:text-primary-light text-heading w-full cursor-pointer outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none',
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
ShadInput.displayName = 'ShadInput';

export { ShadInput };
