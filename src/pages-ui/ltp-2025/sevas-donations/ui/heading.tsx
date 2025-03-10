import { createElement } from 'react';

type HeadingProps = {
  title: string;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5';
  classes?: string;
};

const variants = {
  h1: 'text-center font-ptserif text-[40px] font-bold leading-[48px] text-heading lg:text-[44px] lg:leading-[56px]',
  h2: 'text-center font-ptserif text-[32px] font-bold leading-10 text-heading lg:text-[44px] lg:leading-[56px]',
  h3: 'text-center font-ptserif text-[32px] font-bold leading-10 text-heading',
  h4: 'text-center font-ptserif text-[24px] font-bold leading-10 text-heading',
  h5: 'text-center font-ptserif text-[20px] font-bold leading-8 text-heading',
};

export const Heading = ({ title, variant = 'h2', classes }: HeadingProps) => {
  return createElement(
    variant,
    {
      className: `${variants[variant]} ${classes}`,
    },
    title,
  );
};
