import { FC } from 'react';

import { SelectToggler, SelectTogglerProps } from '../select-toggler';

export const CheckBox: FC<SelectTogglerProps> = (props) => {
  return <SelectToggler {...props} type="checkbox" className="rounded" />;
};

CheckBox.displayName = 'CheckBox';
