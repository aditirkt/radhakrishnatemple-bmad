import { useState } from 'react';

import Image from 'next/image';

import { cn } from '@/utils/tailwind';

import { ArrowDownIcon } from '../icons/arrow-down';

const IMAGE_BASE_PATH = process.env.NEXT_PUBLIC_IMAGE_URL || '';

export type SelectProps<T extends string> = {
  options: T[];
  currentOption: T;
  handler: (option: T) => void;
  transformObj?: Record<T, string>;
  type?: string;
};

export const Select = <T extends string>({ options, currentOption, handler, transformObj, type }: SelectProps<T>) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="relative">
      <div
        className={`hover:bg-gray-50$ mb-2 flex cursor-pointer items-center justify-between rounded-[56px] border border-dark-beige bg-white pl-5 pr-4 ${
          type === 'billingPeriod' ? 'py-3' : 'py-4'
        }`}
        onClick={() => setExpanded(!expanded)}
      >
        <span className="font-satoshi-medium text-base text-heading">
          {transformObj ? transformObj[currentOption] : currentOption}
        </span>
        <ArrowDownIcon variant="primary-dark" className={cn(expanded && 'rotate-180')} />
      </div>
      <ul className={cn('bg-white rounded-2xl border border-dark-beige py-2 shadow-md', expanded ? 'block' : 'hidden')}>
        {options.map((option) => (
          <li
            key={option}
            className="flex cursor-pointer items-center gap-2.5 rounded-2xl px-5 py-3 hover:bg-gray-50"
            onClick={() => {
              handler(option);
              setExpanded(false);
            }}
          >
            <div className="size-5 rounded-full border border-warm-gray">
              <Image
                src={`${IMAGE_BASE_PATH}/icons/radio-checked.svg`}
                alt=""
                width={20}
                height={20}
                className={cn(currentOption !== option && 'hidden')}
              />
            </div>
            <span>{transformObj ? transformObj[option] : option}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
