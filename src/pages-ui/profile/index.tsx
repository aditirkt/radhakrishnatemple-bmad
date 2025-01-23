'use client';

import { FC, useEffect, useState } from 'react';

import { DONATION_HISTORY_LIMIT, useUserStore } from '@/zustand/user-store';

import { useAuthStore } from '@/zustand/auth-store';

import { cn } from '@/utils/tailwind';

import { useBreakpoint } from '@/hooks/use-breakpoint';

import { Heading } from '@/components/heading/heading';

// import { Burger } from '@/components/layout/header/burger-menu';

import { LeftPart } from './left-part';
import { RightPart } from './right-part';

export enum ProfileTabs {
  DETAILS = 'details',
  HISTORY = 'history',
}

export const Profile: FC = () => {
  const isMobile = useBreakpoint();
  const [currentTab, setCurrentTab] = useState<ProfileTabs>(ProfileTabs.DETAILS);
  const [showMenu, setShowMenu] = useState(true);
  const { accessToken } = useAuthStore();
  const {
    fetchDonationHistory,
    donationHistory: { transactions },
  } = useUserStore();

  useEffect(() => {
    fetchDonationHistory(transactions.length || DONATION_HISTORY_LIMIT, 0, true);
  }, [accessToken]);

  const closeMenu = () => {
    setShowMenu(false);
  };

  const switchTab = (tabName: ProfileTabs) => {
    setCurrentTab(tabName);

    if (isMobile) {
      closeMenu();
    }
  };

  return (
    <>
      <div className="my-6 ml-2 flex w-fit items-center md:ml-10 lg:mb-12 lg:mt-16">
        {/* <div className="flex h-[48px] items-center md:hidden">
          <Burger
            isOpen={showMenu}
            onClick={() => {
              setShowMenu(!showMenu);
            }}
          />
        </div> */}
        <div className="hidden lg:block">
          <Heading title="My Profile" />
        </div>
      </div>
      <div className={cn('flex md:min-h-[932px] md:gap-5 border-t border-warm-gray')}>
        {showMenu && <LeftPart currentTab={currentTab} switchTab={switchTab} showMenu={showMenu} />}
        <RightPart currentTab={currentTab} />
      </div>
    </>
  );
};
