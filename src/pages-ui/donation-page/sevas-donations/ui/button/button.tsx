'use client';

import React from 'react';

import { ButtonHTMLAttributes, FC, JSX } from 'react';

import Link from 'next/link';

import { cn } from './../../../../../utils/tailwind';

export type ButtonType = 'button' | 'link';

export type CommonButtonProps<T> = {
  type: T;
  text: string;
  icon?: JSX.Element;
  variant?: keyof typeof variants;
  color?: 'primary' | 'secondary';
  size?: keyof typeof sizes;
  classes?: string;
  centered?: boolean;
  full?: boolean;
  target?: string;
};

type LinkButtonProps = {
  href: string;
};

type NormalButtonProps = {
  onClick: () => void;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export type ButtonProps<T extends ButtonType> = T extends 'link'
  ? LinkButtonProps & CommonButtonProps<T>
  : NormalButtonProps & CommonButtonProps<T>;

const variants = {
  contained: {
    primary: 'bg-primary hover:bg-brightGold text-white font-bold',
    secondary: 'bg-heading hover:bg-orange-400 text-white',
  },
  outlined: {
    primary: 'border bg-white hover:bg-gray-50 text-neutral-900',
    secondary: 'border border-primary text-neutral-900',
  },
};

const sizes = {
  small: 'px-4 py-2.5',
  default: 'px-8 py-3.5 w-full lg:w-[unset]',
};

const DefaultButton: FC<ButtonProps<ButtonType>> = ({
  text,
  icon,
  variant = 'contained',
  color = 'primary',
  size = 'default',
  classes = '',
  full,
}) => (
  <div
    className={cn(
      sizes[size],
      full ? '!w-full' : 'w-full lg:w-fit',
      'z-10 inline-flex cursor-pointer items-center justify-center rounded-[100px]',
      variants[variant][color],
      classes,
    )}
  >
    {icon ? icon : null}
    <span className="text-center font-satoshi-bold text-base">{text}</span>
  </div>
);

export const Button: FC<ButtonProps<ButtonType>> = (props) => {
  const { type, size = 'default', centered, full, classes, target = '_self' } = props;

  if (type === 'link') {
    return (
      <Link
        href={props.href}
        target={target}
        className={cn(
          'z-10',
          full ? 'w-full' : 'w-full lg:w-fit',
          size === 'small' ? 'w-[unset]' : '',
          centered ? 'mx-auto block' : '',
          classes,
        )}
      >
        <DefaultButton {...props} />
      </Link>
    );
  }

  return (
    <button
      onClick={props.onClick}
      disabled={props.disabled}
      className={cn(
        centered ? 'mx-auto block' : '',
        full ? 'w-full' : '',
        props.disabled ? 'pointer-events-none opacity-50' : '',
      )}
    >
      <DefaultButton {...props} />
    </button>
  );
};
