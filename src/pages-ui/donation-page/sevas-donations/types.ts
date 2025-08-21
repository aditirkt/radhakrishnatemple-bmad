export type DonationFormValues = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  amount: string;
  comment?: string;
  consentToContact?: boolean;
  coverFees?: boolean;
  contact?: boolean;
  // Puja services specific fields
  pujaDate?: string;
  pujaTime?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
};

export type Seva = {
  id: number;
  Description: string;
  SponsorsList: string | null;
  Price: number;
  InrPrice: number;
  Title: string;
};

// Extended Seva type with date information for daily schedule sevas
export type SevaWithDate = Seva & {
  date?: string;
  scheduleTitle?: string;
  formattedDate?: string;
};

export enum PaymentService {
  STRIPE = 'stripe',
  PAYPAL = 'paypal',
}

export type HandleFormValues = (field: keyof DonationFormValues, value: string | number | boolean) => void;

export interface SignupsFormValues {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
  comment?: string;
}

export type EventData = {
  id: number;
  attributes: EventAttributes;
};

export type ScheduleItem = {
  id: number;
  Date: string;
  StartTime: string;
  EndTIme: string;
  Details: string;
  Venue: {
    city: string;
    address: string;
    country: {
      name: string;
      shortName: string;
    };
    latitude: number;
    longitude: number;
  };
  Stream: {
    id: number;
    title: string;
    description: string;
    url?: string;
  } | null;
  Sevas: Seva[];
};

export type LiveStreamType = {
  id: number;
  attributes: {
    Title: string; // Changed from any
    Description: string; // Changed from any
    EventSevas: Seva[];
    Schedule: ScheduleItem[];
    SponsorsInfo: {
      id: number;
      name: string;
      logo?: string;
      website?: string;
    }[];
    IsNeedToSignIn: boolean;
  };
};

type LiveStreams = {
  data: LiveStreamType;
};

export type EventAttributes = {
  uuid: string;
  LiveStreams: LiveStreams;
  EventURLSlug: string;
};
