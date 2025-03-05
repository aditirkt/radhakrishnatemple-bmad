import { FC, Suspense } from 'react';

import { Auth } from '@/pages-ui/auth';

const Page: FC = () => {
  return (
    <Suspense>
      <Auth />
    </Suspense>
  );
};

export default Page;
