import { FC, HTMLAttributes, PropsWithChildren, createElement } from 'react';

import { cn } from '@/utils/tailwind';

interface CustomTableCellProps extends PropsWithChildren<HTMLAttributes<HTMLTableCellElement>> {
  component: 'th' | 'td';
  align?: 'start' | 'center' | 'end';
  justify?: 'start' | 'center' | 'end';
}

export const TableCell: FC<CustomTableCellProps> = ({
  children,
  component,
  align = 'start',
  justify = 'center',
  ...rest
}) => {
  return createElement(
    component,
    {
      ...rest,
      className: cn(
        'flex flex-col py-3 px-4 lg:py-4 lg:px-6 border-r last:border-r-0 w-full',
        `items-${align}`,
        `justify-${justify}`,
        component === 'td' && 'bg-white',
        component === 'th' && 'bg-milky text-primary-text text-sm font-satoshi-bold',
        rest.className,
      ),
    },
    children,
  );
};
