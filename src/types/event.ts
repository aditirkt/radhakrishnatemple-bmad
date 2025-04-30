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

export type SubEvent = {
  id: number;
  Name: string;
  StartTime: string;
  EndTime: string;
};

export type SubEventSchedule = {
  id: number;
  Description?: string | null;
  Venue?: VenueType;
  StartDate: string;
  EndDate: string | null;
  SubEvents: SubEvent[];
};

export type ScheduleDay = {
  Location: string;
  Description: string;
  id: number;
  StartDate: string;
  EndDate: string;
  SubEventsSchedules: SubEventSchedule[];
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

  // Add LTProgramSchedule to the EventData type
  LTProgramSchedule?: ScheduleDay[];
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
