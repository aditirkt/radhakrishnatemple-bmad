// types/event.ts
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

// Define LiveStreamScheduleItem type
export type LiveStreamScheduleItem = {
  id: number;
  Date: string;
  StartTime: string;
  EndTIme?: string; // Note: API uses "EndTIme" not "EndTime"
  TimeZone?: string;
  Details?: string;
  Venue?: {
    city?: string;
    address?: string;
    country?: {
      name?: string;
      shortName?: string;
    };
    latitude?: number;
    longitude?: number;
  };
};

// Note: We're NOT defining Seva here to avoid type conflicts
// Import Seva from '@/pages-ui/donation-page/sevas-donations/types' instead

// Update EventData to include the new properties
export type EventData = {
  Content?:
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
  // Add TimeZone property to fix the type error
  TimeZone?: string;

  // Add new properties that we're extracting from LiveStreams
  liveStreamSchedule?: LiveStreamScheduleItem[];
  LiveStreamTitle?: string;
  LiveStreamDescription?: string;
  EventSevas?: any[]; // Use any[] to avoid type conflicts
  SponsorsInfo?: any; // You may want to define a more specific type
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
