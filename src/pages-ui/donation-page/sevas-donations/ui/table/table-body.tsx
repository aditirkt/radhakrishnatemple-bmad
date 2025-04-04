import { FC, HTMLAttributes, PropsWithChildren } from 'react';

import React from 'react';

import { cn } from './../../../../../utils/tailwind';

interface CustomTableBodyProps extends PropsWithChildren<HTMLAttributes<HTMLTableSectionElement>> {
  customClass?: string; // Add any custom properties you need
}

export const TableBody: FC<CustomTableBodyProps> = ({ children, customClass, ...rest }) => {
  return (
    <tbody {...rest} className={cn(customClass, rest.className)}>
      {children}
    </tbody>
  );
};
