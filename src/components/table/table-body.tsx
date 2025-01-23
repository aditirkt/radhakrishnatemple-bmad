import { FC, HTMLAttributes, PropsWithChildren } from 'react';

import { cn } from '@/utils/tailwind';

interface CustomTableBodyProps extends PropsWithChildren<HTMLAttributes<HTMLTableSectionElement>> {}

export const TableBody: FC<CustomTableBodyProps> = ({ children, ...rest }) => {
  return (
    <tbody {...rest} className={cn(rest.className)}>
      {children}
    </tbody>
  );
};
