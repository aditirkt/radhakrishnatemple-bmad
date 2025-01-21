import { FC } from 'react';

import { cn } from '@/utils/tailwind';

import { SelectToggler, SelectTogglerProps } from '../select-toggler';

export const Radio: FC<SelectTogglerProps> = (props) => {
  return <SelectToggler {...props} type="radio" className={cn('rounded-full', props.className)} />;
};
