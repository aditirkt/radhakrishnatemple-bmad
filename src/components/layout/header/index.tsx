import { FC } from 'react';
import Link from 'next/link';

import { Modal } from '@/components/modal/modal';

import { HeaderAuth } from './header-auth';

const menuItems = [
  {
    label: 'Home',
    href: 'https://www.radhakrishnatemple.net/',
    target: '_blank',
  },
];

export const Header: FC = () => {
  return (
    <header className="flex w-full justify-between bg-white50 px-4 xl:px-10">
      <nav className="container mx-auto flex items-center justify-center">
        <ul className="flex space-x-10">
          {menuItems.map((menu, index) => (
            <li key={index} className="cursor-pointer font-satoshi-regular text-base text-primary ">
              <Link href={menu.href} target={menu.target} className="px-4 py-3 hover:bg-white/[.08]">
                {menu.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <HeaderAuth />
      <Modal />
    </header>
  );
};
