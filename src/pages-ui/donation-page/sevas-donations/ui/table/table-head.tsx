import { FC, HTMLAttributes } from 'react';

import React from 'react';

import { cn } from './../../../../../utils/tailwind';

// Directly extend HTMLAttributes<HTMLTableSectionElement> instead of using PropsWithChildren
export const TableHead: FC<HTMLAttributes<HTMLTableSectionElement>> = ({ children, ...rest }) => {
  return (
    <thead {...rest} className={cn(rest.className)}>
      {children}
    </thead>
  );
};
