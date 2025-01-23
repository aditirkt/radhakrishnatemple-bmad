import { FC } from 'react';

import { Heading } from '@/components/heading/heading';

import { HistoryTable } from './history-table';

export const HistoryTab: FC = () => {
  return (
    <>
      <Heading variant="h3" title="Donation history" />
      <HistoryTable />
    </>
  );
};
