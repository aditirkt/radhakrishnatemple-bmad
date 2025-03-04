'use client';

import Image from 'next/image';
import { FC, JSX, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

import { ModalViews, useModalStore } from '@/zustand/modal-store';
import { useBlockScroll } from '@/hooks/use-block-scroll';

import { SignInView } from './sign-in-view';

export const Modal: FC = () => {
  const { open, view, handleModalOpen } = useModalStore();
  const router = useRouter();
  const pathname = usePathname();

  useBlockScroll(open);

  useEffect(() => {
    handleModalOpen(false);
  }, [pathname]);

  if (!open) {
    return <></>;
  }

  const views: Record<ModalViews, JSX.Element> = {
    [ModalViews.SIGN_IN]: <SignInView />,
  };

  return (
    <div className="fixed inset-0 z-50 flex size-full bg-black/40">
      <div className="relative m-auto flex size-full flex-col items-center justify-start gap-10 overflow-auto bg-milky px-4 py-8 pt-20 lg:size-fit lg:max-w-[900px] lg:rounded-[20px] lg:p-20">
        <div
          onClick={() => {
            if (pathname.includes('/portal') || pathname.includes('/sme')) {
              if (window?.history?.length) {
                void router.back();
              } else {
                void router.replace('/');
              }
            }

            handleModalOpen(false);
          }}
          className="absolute right-6 top-6 size-12 cursor-pointer rounded-[100px] bg-[#FBE5C4]/[.4] p-3.5 hover:bg-[#FBE5C4]/[.5]"
        >
          <Image
            src={`${process.env.NEXT_PUBLIC_IMAGE_URL ?? ''}/icons/close.svg`}
            alt="close"
            width={20}
            height={20}
          />
        </div>
        {views[view]}
      </div>
    </div>
  );
};
