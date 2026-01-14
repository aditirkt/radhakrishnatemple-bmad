import { additionalSponsors, mergeSevaSponsors, SevaOpportunitiesPaymentHistory } from '@/utils/helpers';

import { StepContainer } from './step-container';
import { Seva, SevaWithDate } from './types';
import { Table } from './ui/table/table';
import { TableHead } from './ui/table/table-head';
import { TableRow } from './ui/table/table-row';
import { TableCell } from './ui/table/table-cell';
import { TableBody } from './ui/table/table-body';
import { SevaSponsor } from './ui/seva-sponsor';

export type SevaOpportunitiesFormValues = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  comment: string;
  // Puja services specific fields
  pujaDate?: string;
  pujaTime?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
};

export type SevaOpportunitiesValidationErrors = Omit<SevaOpportunitiesFormValues, 'comment'>;

export const initialValuesSevas: SevaOpportunitiesFormValues = {
  firstName: '',
  lastName: '',
  phoneNumber: '',
  email: '',
  comment: '',
  // Initialize puja services fields
  pujaDate: '',
  pujaTime: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
};

export const initialErrors: SevaOpportunitiesValidationErrors = {
  firstName: '',
  lastName: '',
  phoneNumber: '',
  email: '',
  // Initialize puja services error fields
  pujaDate: '',
  pujaTime: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
};

export interface SevaOpportunitiesProps {
  eventSevas: Seva[];
  sevaOpportunitiesPaymentHistory: SevaOpportunitiesPaymentHistory[];
  slug: string;
  preselectedSeva?: string | null;
}

export const SevaOpportunities = ({
  eventSevas,
  sevaOpportunitiesPaymentHistory,
  slug,
  preselectedSeva,
}: SevaOpportunitiesProps) => {
  // Helper function to check if a date is in the past
  const isDateInPast = (dateString: string): boolean => {
    try {
      const [year, month, day] = dateString.split('-').map(Number);
      const date = new Date(year, month - 1, day);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      date.setHours(0, 0, 0, 0);
      return date < today;
    } catch {
      return false;
    }
  };

  // Filter out sevas with past dates
  const filteredSevas = eventSevas.filter((seva) => {
    const sevaWithDate = seva as SevaWithDate;
    // If seva has a date, only include if it's not in the past
    if (sevaWithDate.date) {
      return !isDateInPast(sevaWithDate.date);
    }
    // If no date, include the seva
    return true;
  });

  const anotherSponsors = additionalSponsors(filteredSevas);
  const allSponsors = mergeSevaSponsors(anotherSponsors, sevaOpportunitiesPaymentHistory);

  return (
    <section className="px-4 sm:px-2 md:px-8 md:max-w-full sm:max-w-[470px] text-start" id="sevas">
      <div className="centered flex flex-col items-center">
        {filteredSevas && filteredSevas.length > 0 && (
          <div className="my-6 md:my-8 flex flex-col justify-center">
            <StepContainer eventSevas={filteredSevas} id="eventSevas" slug={slug} preselectedSeva={preselectedSeva} />
          </div>
        )}

        {/* hide seva and sponsor names */}
        {slug !== 'puja-services' && slug !== 'astrology-services' && allSponsors.length > 0 && (
          <Table className="mt-6 w-full border border-accent">
            <TableHead className="bg-primary text-black">
              <TableRow className="border-b border-accent/20">
                <TableCell
                  component="th"
                  className="border-r border-accent/20 px-4 py-2 text-left text-lg md:text-xl font-semibold w-1/2"
                >
                  Seva Opportunities
                </TableCell>
                <TableCell component="th" className="px-4 py-2 text-left text-lg md:text-xl font-semibold w-1/2">
                  Seva Sponsors
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {allSponsors.map((payment, index) => (
                <TableRow key={index} className="border-b border-accent/20 hover:bg-accent/20">
                  {/* Seva Opportunity */}
                  <TableCell
                    component="td"
                    className="border-r border-accent/20 px-4 py-2 text-base md:text-lg text-left w-1/2"
                  >
                    <span className="font-cinzel font-bold text-primaryDark">{payment.sevaOpportunity}</span>
                  </TableCell>

                  {/* Seva Sponsors */}
                  <TableCell component="td" className="px-4 py-2 text-base md:text-lg w-1/2">
                    <div className="flex flex-wrap items-center gap-2 font-cinzel text-black">
                      {payment.sevaSponsors.map((sponsor, index) => (
                        <SevaSponsor key={index}>{sponsor}</SevaSponsor>
                      ))}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </section>
  );
};
