export type VenueType = {
  city: string;
  address: string;
  country: {
    name: string;
    shortName: string;
  };
  latitude: number;
  longitude: number;
};

export type EventData = {
  Content:
    | {
        __component: string;
        Title: string;
        SelectedTabContent?:
          | {
              Title: string;
              Description: string;
              Image?:
                | {
                    data?:
                      | {
                          attributes?: { url?: string | undefined } | undefined;
                        }
                      | undefined;
                  }
                | undefined;
            }[]
          | undefined;
      }[]
    | undefined;
  EventDescription: string;
  EventSubtitle: string;
  StartTime: string;
  EndTime: string | null;
  Venue: VenueType | undefined;
  uuid: string;
  EventTitle: string;
  IsRegistration: boolean;
  BannerURL: string;
  WhatsAppGroupUrl: string | null;
  ContactEmail: string;
  ContactPhoneNumber: string;
  EventURLSlug?: string;
  EventType?: string[];
};

export type EventState = EventData & {
  isLoading: boolean;
  error: string | null;
};

export type EventContextType = {
  eventData: EventState;
  refreshEvent: () => Promise<void>;
  isValidEvent: boolean;
};
