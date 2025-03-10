// import {
//   additionalSponsors,
//   mergeSevaSponsors,
//   SevaOpportunitiesPaymentHistory,
// } from "@/src/app/utils/helpers";
import { additionalSponsors, mergeSevaSponsors, SevaOpportunitiesPaymentHistory } from '@/utils/helpers';

import { StepContainer } from './step-container';
import { Seva } from './types';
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
};

export type SevaOpportunitiesValidationErrors = Omit<SevaOpportunitiesFormValues, 'comment'>;

export const initialValuesSevas: SevaOpportunitiesFormValues = {
  firstName: '',
  lastName: '',
  phoneNumber: '',
  email: '',
  comment: '',
};

export const initialErrors: SevaOpportunitiesValidationErrors = {
  firstName: '',
  lastName: '',
  phoneNumber: '',
  email: '',
};

export interface SevaOpportunitiesProps {
  eventSevas: Seva[];
  sevaOpportunitiesPaymentHistory: SevaOpportunitiesPaymentHistory[];
  slug: string;
}

export const SevaOpportunities = ({ eventSevas, sevaOpportunitiesPaymentHistory, slug }: SevaOpportunitiesProps) => {
  const anotherSponsors = additionalSponsors(eventSevas);
  const allSponsors = mergeSevaSponsors(anotherSponsors, sevaOpportunitiesPaymentHistory);

  return (
    <section className="px-4 text-start sm:max-w-[470px] sm:px-2 md:max-w-full md:px-8" id="sevas">
      <div className="centered flex flex-col items-center">
        {eventSevas && eventSevas.length > 0 && (
          <div className="my-6 flex flex-col justify-center md:my-8">
            <StepContainer eventSevas={eventSevas} id="eventSevas" slug={slug} />
          </div>
        )}
        {allSponsors.length > 0 && (
          <Table className="border-primaryLight mt-6 w-full border">
            <TableHead className="bg-white50 text-gold">
              <TableRow className="border-primaryLight border-b">
                <TableCell
                  component="th"
                  className="border-primaryLight w-1/2 border-r px-4 py-2 text-left text-lg font-semibold md:text-xl"
                >
                  Seva Opportunities
                </TableCell>
                <TableCell component="th" className="w-1/2 px-4 py-2 text-left text-lg font-semibold md:text-xl">
                  Seva Sponsors
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {allSponsors.map((payment, index) => (
                <TableRow key={index} className="border-gold hover:bg-gold/20 border-b">
                  {/* Seva Opportunity */}
                  <TableCell
                    component="td"
                    className="border-primaryLight w-1/2 border-r px-4 py-2 text-left text-base md:text-lg"
                  >
                    <span className="font-cinzel font-bold">{payment.sevaOpportunity}</span>
                  </TableCell>

                  {/* Seva Sponsors */}
                  <TableCell component="td" className="w-1/2 px-4 py-2 text-base md:text-lg">
                    <div className="font-cinzel flex flex-wrap items-center gap-2">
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
