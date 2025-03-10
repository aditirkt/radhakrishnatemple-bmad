import { FC, HTMLAttributes } from 'react';

import { cn } from '@/utils/tailwind';

export const Table: FC<HTMLAttributes<HTMLTableElement>> = ({ children, ...rest }) => {
  return (
    <div
      className={cn(
        'w-full overflow-auto font-satoshi-medium border shadow-sm border-brightGold border-dashed rounded-3xl',
        rest.className,
      )}
    >
      <table {...rest} className="w-full">
        {children}
      </table>
    </div>
  );
};
