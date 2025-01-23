import { FC } from 'react';

import { DONATION_HISTORY_LIMIT, useUserStore } from '@/zustand/user-store';

import { Transaction } from '@/api/donation/donations-history';

import { formatPrice } from '@/utils/format-price';

import { Button } from '@/components/button/button';

import { useLoadingStore } from '@/zustand/loading-store';

import { useBreakpoint } from '@/hooks/use-breakpoint';

import { Table } from '@/components/table/table';
import { TableHead } from '@/components/table/table-head';
import { TableBody } from '@/components/table/table-body';

import { TableRow } from '@/components/table/table-row';

import { TableCell } from '@/components/table/table-cell';

import { formatDate } from '@/utils/format-date';

import { DateSorting } from './date-sorting';

const columns = [
  {
    title: 'Date:',
    dataIndex: 'date',
    key: 'date',
  },
  {
    title: 'Amount',
    dataIndex: 'amount',
    key: 'amount',
  },
  {
    title: 'Reason',
    dataIndex: 'reason',
    key: 'reason',
  },
];

export type HistoryTableRow = {
  date: string;
  amount: string;
  reason: string;
};

const formatTransactions = (transactions: Transaction[]): HistoryTableRow[] =>
  transactions.map(({ amount, currency, comment, updatedAt }) => ({
    date: formatDate(updatedAt),
    amount: formatPrice(amount, currency),
    reason: comment || '',
  }));

export const HistoryTable: FC = () => {
  const { isLoading } = useLoadingStore();
  const isMobile = useBreakpoint();
  const {
    donationHistory: { transactions, count },
    fetchDonationHistory,
    donationHistoryOffset,
  } = useUserStore();

  const loadMore = count > transactions.length;

  return (
    <>
      {transactions.length ? (
        <Table className="border-warm-gray">
          <TableHead className="border-b border-warm-gray">
            <TableRow className="grid grid-cols-[minmax(200px,_1fr)_minmax(200px,_1fr)_minmax(560px,_3fr)] border-warm-gray">
              {columns.map(({ title }, i) => (
                <TableCell
                  component="th"
                  key={i}
                  className="border-warm-gray px-4 py-[15px] font-satoshi-medium text-base leading-5 text-heading"
                >
                  <div className="flex">
                    {title}&nbsp;{title === 'Date:' && <DateSorting />}
                  </div>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {formatTransactions(transactions).map(({ date, amount, reason }, i) => (
              <TableRow
                key={i}
                className="grid grid-cols-[minmax(200px,_1fr)_minmax(200px,_1fr)_minmax(560px,_3fr)] border-warm-gray"
              >
                <TableCell component="td" className="border-warm-gray px-4 py-[15px] font-satoshi-regular text-primary">
                  {date}
                </TableCell>
                <TableCell component="td" className="border-warm-gray px-4 py-[15px] font-satoshi-regular text-primary">
                  {amount}
                </TableCell>
                <TableCell component="td" className="border-warm-gray px-4 py-[15px] font-satoshi-regular text-primary">
                  {reason}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <div className="mx-auto my-3 text-center font-satoshi-medium text-xl text-primary">
          You don&apos;t have donation history yet
        </div>
      )}
      {loadMore && (
        <Button
          full={!!isMobile}
          type="button"
          variant="contained"
          color="primary"
          text={isLoading ? 'Processing...' : 'Load more'}
          onClick={() => fetchDonationHistory(DONATION_HISTORY_LIMIT, donationHistoryOffset)}
          centered
          disabled={isLoading}
        />
      )}
    </>
  );
};
