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

export type ContentComponent = {
  __component: string;
  Title: string;
  SelectedTabContent?: Array<{
    id?: string; // Added id as optional for compatibility
    Title: string;
    Description: string;
    Image?: {
      data?: {
        attributes?: { url?: string };
      };
    };
  }>;
};

export type FAQItem = {
  id?: number;
  Question: string;
  Answer: string;
};

// Modified EventData to include index signature
export interface EventData {
  Title?: any;
  TimeZone?: string;
  Content?: ContentComponent[];
  EventDescription?: string;
  EventSubtitle?: string;
  StartTime?: string;
  EndTime?: string | null;
  Venue?: VenueType;
  uuid?: string;
  EventTitle?: string;
  IsRegistration?: boolean;
  BannerURL?: string;
  WhatsAppGroupUrl?: string | null;
  ContactEmail?: string;
  ContactPhoneNumber?: string;
  EventURLSlug?: string;
  EventType?: string[];
  LTProgramSchedule?: ScheduleDay[];
  FAQ?: FAQItem[];
  // Add index signature to allow for additional properties
  [key: string]: unknown;
}

// LiveStream schedule item type
export interface LiveStreamScheduleItem {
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
}

// Enhanced event data interface extends EventData
export interface EnhancedEventData extends EventData {
  liveStreamSchedule?: LiveStreamScheduleItem[];
  sponsorshipData?: {
    sevas: any[];
    paymentHistory: any[]; // Use actual type from utilities
    title: string;
    desc: string;
  };
  // Ensure index signature is maintained
  [key: string]: unknown;
}

// For EventContext types
export type EventState = EventData & {
  isLoading: boolean;
  error: string | null;
};

export type EventContextType = {
  eventData: EventState;
  refreshEvent: () => Promise<void>;
  isValidEvent: boolean;
};
