import { useAuthStore } from '@/zustand/auth-store';
import { useModalStore } from '@/zustand/modal-store';

import { ProfileActions } from './profile-actions';

export const HeaderAuth = () => {
  const { handleModalOpen } = useModalStore();
  const { isAuth, isLoading } = useAuthStore();

  return (
    !isLoading &&
    (isAuth ? (
      <ProfileActions />
    ) : (
      <button
        className="cursor-pointer text-nowrap py-3 font-satoshi-medium text-base text-white hover:bg-white/[.08] md:px-3 lg:px-4"
        onClick={() => {
          handleModalOpen(true);
        }}
      >
        Sign in
      </button>
    ))
  );
};
