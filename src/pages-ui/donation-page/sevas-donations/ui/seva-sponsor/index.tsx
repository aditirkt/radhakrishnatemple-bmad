import { FC, PropsWithChildren } from 'react';

import React from 'react';

export const SevaSponsor: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="flex items-center gap-2">
      <div className="size-2 shrink-0 rounded-full bg-dark-beige" />
      {children}
    </div>
  );
};
