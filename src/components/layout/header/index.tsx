import { FC } from 'react';

import { Modal } from '@/components/modal/modal';

import { HeaderAuth } from './header-auth';

export const Header: FC = () => {
  return (
    <header className="flex w-full justify-end bg-beige px-4 xl:px-10">
      <HeaderAuth />
      <Modal />
    </header>
  );
};
