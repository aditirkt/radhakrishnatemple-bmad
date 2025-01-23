import { FC } from 'react';

import { Heading } from '@/components/heading/heading';

import { UserAvatar } from './user-avatar';
import { PersonalDetails } from './personal-details';

export const DetailsTab: FC = () => {
  return (
    <>
      <Heading variant="h3" title="Account details" />
      <UserAvatar />
      <PersonalDetails />
    </>
  );
};
