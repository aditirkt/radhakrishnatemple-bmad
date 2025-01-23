import { FC } from 'react';

import { Button } from '@/components/button/button';
import { useAuthStore } from '@/zustand/auth-store';

import { cn } from '@/utils/tailwind';

import { ProfileTabs } from '..';

type LeftPartProps = {
  currentTab: ProfileTabs;
  switchTab: (tabName: ProfileTabs) => void;
  showMenu: boolean;
};

const buttons = [
  {
    name: 'details',
    text: 'Account details',
  },
  {
    name: 'history',
    text: 'Donation history',
  },
] as const;

export const LeftPart: FC<LeftPartProps> = ({ currentTab, switchTab, showMenu }) => {
  const { signOut } = useAuthStore();

  return (
    <div
      className={cn('absolute right-0 left-0 flex bg-white md:static md:h-auto duration-300 md:flex z-50', {
        flex: showMenu,
      })}
    >
      <div className="md:ty-14 flex w-full shrink-0 flex-col items-start justify-between gap-12 rounded-b-xl bg-warm-gray/25 p-4 py-8 md:size-auto md:pr-32 md:pt-20">
        <div className="flex flex-col gap-6">
          {buttons.map(({ name, text }, i) => (
            <button
              onClick={(e) => switchTab(e.currentTarget.name as ProfileTabs)}
              key={i}
              name={name}
              className={cn(
                'cursor-pointer rounded-[30px] px-6 py-3.5 font-satoshi-medium text-xl leading-6 text-primary-light hover:bg-beige/[.5] text-start',
                currentTab === name && 'bg-beige text-heading pointer-events-none',
              )}
            >
              {text}
            </button>
          ))}
        </div>
        <Button variant="outlined" color="primary" type="button" onClick={signOut} text="Sign out" />
      </div>
    </div>
  );
};
