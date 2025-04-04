import { FC, HTMLAttributes } from 'react';

import React from 'react';

import { cn } from './../../../../../utils/tailwind';

export const Table: FC<HTMLAttributes<HTMLTableElement>> = ({ children, ...rest }) => {
  return (
    <div
      className={cn(
        'w-full overflow-auto font-satoshi-medium border shadow-sm border-black rounded-[40px] border-dashed',
        rest.className,
      )}
    >
      <table {...rest} className="table-auto w-full">
        {children}
      </table>
    </div>
  );
};
