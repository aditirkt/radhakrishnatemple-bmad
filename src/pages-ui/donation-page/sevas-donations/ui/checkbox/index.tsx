'use client';

import React from 'react';

import { FC } from 'react';

import { SelectToggler, SelectTogglerProps } from '../selectToggler';

export const CheckBox: FC<SelectTogglerProps> = (props) => {
  return <SelectToggler {...props} type="checkbox" className="rounded" />;
};

CheckBox.displayName = 'CheckBox';
