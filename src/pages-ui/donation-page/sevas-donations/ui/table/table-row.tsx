import { FC, HTMLAttributes, PropsWithChildren } from 'react';

import React from 'react';

import { cn } from './../../../../../utils/tailwind';

interface CustomTableRowProps extends PropsWithChildren<HTMLAttributes<HTMLTableRowElement>> {
  customStyle?: string; // Add any custom properties you need
}

export const TableRow: FC<CustomTableRowProps> = ({ children, customStyle, ...rest }) => {
  return (
    <tr
      {...rest}
      className={cn(
        'flex border-b last:border-b-0 border-black',
        customStyle, // Use customStyle here
        rest.className,
      )}
    >
      {children}
    </tr>
  );
};
