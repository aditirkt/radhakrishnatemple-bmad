import { FC, HTMLAttributes, PropsWithChildren } from 'react';

import { cn } from '@/utils/tailwind';

interface CustomTableRowProps extends PropsWithChildren<HTMLAttributes<HTMLTableRowElement>> {}

export const TableRow: FC<CustomTableRowProps> = ({ children, ...rest }) => {
  return (
    <tr {...rest} className={cn('flex border-b last:border-b-0', rest.className)}>
      {children}
    </tr>
  );
};
