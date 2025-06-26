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
};

export type Seva = {
  id: number;
  Description: string;
  SponsorsList: string | null;
  Price: number;
  InrPrice: number;
  Title: string;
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

export type LiveStreamType = {
  id: number;
  attributes: {
    Title: string; // Changed from any
    Description: string; // Changed from any
    EventSevas: Seva[];
    // SponsorsInfo: SponsorsInfo[];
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
