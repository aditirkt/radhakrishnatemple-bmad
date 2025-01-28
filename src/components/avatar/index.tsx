import Image from 'next/image';
import { FC } from 'react';

interface AvatarProps {
  url: string;
  size?: number;
  letter?: string;
}

export const Avatar: FC<AvatarProps> = ({ url, letter, size = 32 }) => {
  return url ? (
    <div style={{ height: size, width: size }} className="relative shrink-0 overflow-hidden rounded-full">
      <Image src={process.env.NEXT_PUBLIC_IMAGE_URL + url} alt="avatar" fill sizes="100%" className="object-cover" />
    </div>
  ) : letter ? (
    <div
      style={{ height: size, width: size, fontSize: size / 2 }}
      className="flex size-8 items-center justify-center rounded-full bg-beige font-satoshi-medium"
    >
      {letter?.toUpperCase()}
    </div>
  ) : (
    <Image
      src={`${process.env.NEXT_PUBLIC_IMAGE_URL}/icons/avatar-default.svg`}
      alt="avatar"
      width={size}
      height={size}
    />
  );
};
