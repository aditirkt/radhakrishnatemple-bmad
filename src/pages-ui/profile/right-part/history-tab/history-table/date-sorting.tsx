import { FC, useState } from 'react';

import { cn } from '@/utils/tailwind';
import { useUserStore } from '@/zustand/user-store';
import { ArrowDownIcon } from '@/components/icons/arrow-down';

const values = [
  {
    value: 'DESC',
    name: 'Newest',
  },
  {
    value: 'ASC',
    name: 'Oldest',
  },
] as const;

export const DateSorting: FC = () => {
  const { sortDonationHistory } = useUserStore();

  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<'Newest' | 'Oldest'>(values[0].name);

  return (
    <div className="relative cursor-pointer">
      <div className="flex gap-1.5" onClick={() => setExpanded(!expanded)}>
        <span className="min-w-[53px] font-satoshi-medium text-base leading-5 text-primary-light">{selected}</span>
        <button>
          <ArrowDownIcon variant="light-brown" className={cn(expanded && 'rotate-180')} />
        </button>
      </div>
      <ul
        className={cn(
          'absolute -left-12 top-10 bg-white py-0.5 rounded-xl shadow-md min-w-[140px]',
          expanded ? 'flex flex-col' : 'hidden',
        )}
      >
        {values.map(({ value, name }) => (
          <li
            key={value}
            className="px-4 py-3 font-satoshi-medium text-base leading-5 text-primary-text hover:text-heading"
            onClick={() => {
              setSelected(name);
              sortDonationHistory(value);
              setExpanded(false);
            }}
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
};
