import { FC, HTMLAttributes, PropsWithChildren } from 'react';

import { cn } from '@/utils/tailwind';

interface CustomTableHeadProps extends PropsWithChildren<HTMLAttributes<HTMLTableSectionElement>> {}

export const TableHead: FC<CustomTableHeadProps> = ({ children, ...rest }) => {
  return (
    <thead {...rest} className={cn(rest.className)}>
      {children}
    </thead>
  );
};
