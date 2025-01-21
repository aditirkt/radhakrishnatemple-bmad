import { FC } from 'react';

export const LoadingScreen: FC = () => {
  return (
    <div
      className="fixed left-0 top-0 z-50 flex size-full min-h-screen items-center justify-center bg-black/50"
      style={{ overflowY: 'hidden' }}
    >
      <div className="size-10 animate-spin rounded-full border-4 border-blue-500 border-t-gray-200" />
    </div>
  );
};
