import { Seva } from '@/pages-ui/ltp-2025/sevas-donations/types';

export type SevaOpportunitiesPaymentHistory = {
  sevaOpportunity: string;
  sevaSponsors: string[];
  quantity?: string | number;
};

export const additionalSponsors = (sevas: Seva[]): SevaOpportunitiesPaymentHistory[] => {
  return sevas
    .filter((seva) => seva.SponsorsList)
    .map(({ Title, SponsorsList }) => {
      return {
        sevaOpportunity: Title,
        sevaSponsors: SponsorsList!.split(','),
      };
    });
};

export const mergeSevaSponsors = (
  list1: SevaOpportunitiesPaymentHistory[],
  list2: SevaOpportunitiesPaymentHistory[],
): SevaOpportunitiesPaymentHistory[] => {
  // Create a mapping from names to objects from the first array
  const map = new Map<string, SevaOpportunitiesPaymentHistory>();

  list1.forEach((obj) => {
    map.set(obj.sevaOpportunity, { ...obj });
  });

  // Merge values from the second array into the map
  list2.forEach((obj) => {
    if (map.has(obj.sevaOpportunity)) {
      const existing = map.get(obj.sevaOpportunity)!;
      existing.sevaSponsors = [
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-ignore
        ...new Set([...existing.sevaSponsors, ...obj.sevaSponsors]),
      ] as SevaOpportunitiesPaymentHistory['sevaSponsors'];
    } else {
      map.set(obj.sevaOpportunity, { ...obj });
    }
  });

  // Convert the map back to an array
  return Array.from(map.values());
};
