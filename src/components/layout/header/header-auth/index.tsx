import { useAuthStore } from '@/zustand/auth-store';

import { ProfileActions } from './profile-actions';

export const HeaderAuth = () => {
  const { isAuth, isLoading } = useAuthStore();

  const checkOrigin = () => {
    console.log(window.location.href, 'window.location.href');
  };

  function redirectToJKYogLogin() {
    // Save current URL to return after login
    const returnUrl = window.location.pathname;
    localStorage.setItem('returnUrl', returnUrl);

    // Redirect to JKYog login with callback to RKT
    const callbackUrl = `${window.location.origin}/auth/callback`;

    console.log(callbackUrl, 'callbackUrl');

    // window.location.href = `https://jkyog.org/login?redirect=${encodeURIComponent(callbackUrl)}`;
    window.location.href = `http://localhost:3001/login?redirect=${encodeURIComponent(callbackUrl)}`;
  }

  return !isLoading && isAuth ? (
    <>
      <button
        className="cursor-pointer text-nowrap py-3 font-satoshi-medium text-base text-white hover:bg-white/[.08] md:px-3 lg:px-4"
        onClick={checkOrigin}
      >
        Check origin
      </button>
      <ProfileActions />
    </>
  ) : (
    <button
      className="cursor-pointer text-nowrap py-3 font-satoshi-medium text-base text-white hover:bg-white/[.08] md:px-3 lg:px-4"
      onClick={redirectToJKYogLogin}
    >
      Sign in
    </button>
  );
};
