import { FC, HTMLAttributes, PropsWithChildren } from 'react';

import { cn } from '@/utils/tailwind';

interface CustomTableProps extends PropsWithChildren<HTMLAttributes<HTMLTableElement>> {}

export const Table: FC<CustomTableProps> = ({ children, ...rest }) => {
  return (
    <div className={cn('w-full overflow-auto rounded-[16px] font-satoshi-medium border shadow-sm', rest.className)}>
      <table {...rest} className="w-full">
        {children}
      </table>
    </div>
  );
};
