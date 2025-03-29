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
    <div className="fixed z-10 w-full bg-primary px-4 text-sm text-black hidden lg:block">
      <div className="container mx-auto flex items-center justify-between">
        {/* Left Links */}
        <div className="flex space-x-6">
          <a href="https://www.radhakrishnatemple.net/volunteer" className="hover:underline">
            Volunteer
          </a>
          <a href="https://www.radhakrishnatemple.net/blog/" className="hover:underline">
            Blog
          </a>
        </div>
        <ul className="flex space-x-10">
          {menuItems.map((menu, index) => (
            <li key={index} className="cursor-pointer font-satoshi-regular text-base text-black hidden">
              <Link href={menu.href} target={menu.target} className="px-4 py-3 hover:bg-white/[.08]">
                {menu.label}
              </Link>
            </li>
          ))}
        </ul>
        {/* Right Links */}
        <div className="flex items-center space-x-6">
          <HeaderAuth />
          <a href="https://www.jkyog.org/radha-krishna-bhakti-app" className="hover:underline">
            Get our App
          </a>
          <Modal />
        </div>
      </div>
    </div>
  );
};
