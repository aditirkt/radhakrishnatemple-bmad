import { FC, InputHTMLAttributes, ReactElement } from 'react';

import React from 'react';

import Image from 'next/image';

import parse from 'html-react-parser';

export interface SelectTogglerProps extends InputHTMLAttributes<HTMLInputElement> {
  text: string | ReactElement | ReturnType<typeof parse>;
  checked: boolean;
  className?: string;
}

export const SelectToggler: FC<SelectTogglerProps> = (props) => {
  return (
    <label className="flex cursor-pointer items-center font-satoshi-medium text-lg text-heading">
      <div
        className={`
          flex shrink-0 size-5 border-neutral-600 mr-2 relative
          ${props.checked ? 'bg-primary border-none' : 'border'}
          ${props.className}
        `}
      >
        <Image
          src={process.env.NEXT_PUBLIC_IMAGE_URL + '/icons/tick.svg'}
          alt="tick"
          fill
          sizes="100%"
          className="p-0.5"
        />
      </div>
      <input {...props} className="hidden" />
      {props.text}
    </label>
  );
};
