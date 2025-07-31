import { useState, useEffect } from 'react';

import Link from 'next/link';

import { cn } from '@/utils/tailwind';
import { useAuthStore } from '@/zustand/auth-store';
import { useUserStore } from '@/zustand/user-store';
import { ArrowDownIcon } from '@/components/icons/arrow-down';

import { Avatar } from '@/components/avatar';

import { useClickOutside } from '@/hooks/use-click-outside';
import { useBreakpoint } from '@/hooks/use-breakpoint';

export const ProfileActions = () => {
  const { accessToken, signOut } = useAuthStore();
  const [handleOpen, setHandleOpen] = useState(false);
  const {
    accountDetails: { firstName, lastName, avatarUrl },
    fetchAccountDetails,
  } = useUserStore();

  const ref = useClickOutside(() => setHandleOpen(false));
  const isMobile = useBreakpoint(1280);

  const profileActions = [
    {
      id: 1,
      element: <Link href="/donation/profile">My Profile</Link>,
    },

    {
      id: 3,
      element: <div onClick={signOut}>Sign Out</div>,
    },
  ];

  useEffect(() => {
    if (accessToken) {
      void fetchAccountDetails(accessToken, true);
    }
  }, [accessToken, fetchAccountDetails]);

  return (
    <div
      ref={ref}
      className="group relative flex cursor-pointer items-center gap-2 py-1.5 md:px-4"
      onMouseEnter={() => (isMobile ? undefined : setHandleOpen(true))}
      onMouseLeave={() => (isMobile ? undefined : setHandleOpen(false))}
    >
      <div className="flex items-center gap-2" onClick={() => setHandleOpen(!handleOpen)}>
        <Avatar url={avatarUrl} letter={firstName?.[0]} />
        {firstName && (
          <div className="font-satoshi-medium text-base leading-5 text-heading">
            <div className="flex w-fit justify-center text-white">
              <span>{firstName}</span>&nbsp;<span>{lastName}</span>
            </div>
          </div>
        )}
        <div className={cn('transition', handleOpen ? 'rotate-180' : '')}>
          <ArrowDownIcon variant="secondary" />
        </div>
      </div>
      <ul
        className={cn(
          'absolute bottom-0 right-0 z-[60] w-[202px] translate-y-[100%] flex-col rounded border bg-white shadow-md transition',
          handleOpen ? 'flex' : 'hidden',
          isMobile && 'left-0',
        )}
      >
        {profileActions.map(({ id, element }) => (
          <li className="p-3 font-satoshi-medium text-base leading-5 text-primary-text hover:text-heading" key={id}>
            {element}
          </li>
        ))}
      </ul>
    </div>
  );
};
