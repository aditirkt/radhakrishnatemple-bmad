import { FC } from 'react';
import Image from 'next/image';

import { cn } from '@/utils/tailwind';

type Statuses = 'Paid' | 'Pending' | 'Failed';

export const StatusCell: FC<{ status: Statuses }> = ({ status }) => {
  const color = status === 'Paid' ? 'text-success' : status === 'Pending' ? 'text-button' : 'text-error';
  return (
    <td className={cn('px-4 py-[15px] font-satoshi-bold text-base text-button', color)}>
      <div className="flex items-center justify-between">
        {status} {status === 'Paid' && <DownloadButton />}
      </div>
    </td>
  );
};

const DownloadButton: FC = () => {
  return (
    <button>
      <Image
        src={`${process.env.NEXT_PUBLIC_IMAGE_URL ?? ''}/icons/download.svg`}
        alt="download"
        width={34}
        height={34}
      />
    </button>
  );
};
