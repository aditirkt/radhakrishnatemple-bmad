import { FC } from 'react';

import { Metadata } from 'next';

import { Profile } from '@/pages-ui/profile';

export const metadata: Metadata = {
  title: 'JKYog: Your Profile | Manage Your Account',
  description:
    'Access and manage your JKYog account. Update personal information, view activity, and customize your preferences in this secure user profile area.',
  openGraph: {
    title: 'JKYog: Your Profile | Manage Your Account',
    description:
      'Access and manage your JKYog account. Update personal information, view activity, and customize your preferences in this secure user profile area.',
  },
};

const Page: FC = () => {
  return (
    <main className="overflow-hidden">
      <Profile />
    </main>
  );
};

export default Page;
