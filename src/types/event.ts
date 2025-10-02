import { ReactNode } from 'react';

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

export enum EventLocation {
  ONLINE = 'Online',
  IN_PERSON = 'In-person',
  BOTH = 'Both',
}

export enum PricingEventType {
  FREE = 'free',
  PAID = 'paid',
}

export type CountryType = {
  name: string;
  shortName: string;
};

export type Venue = {
  city: string;
  address: string;
  country: CountryType;
  latitude: number;
  longitude: number;
} | null;

export enum EventTypes {
  FEATURED = 'Featured',
  MEET_SWAMIJI = 'MeetSwamiji',
  RETREAT = 'Retreat',
  LIFE_TRANSFORMATION = 'LifeTransformation',
  LIFE_TRANSFORMATION_2 = 'LifeTransformation2',
  LIFE_TRANSFORMATION_3 = 'LifeTransformation3',
  GENERAL = 'General',
  YUTH = 'Yuth',
}

type EventTypeTuple =
  | readonly [EventTypes]
  | readonly [EventTypes, EventTypes]
  | readonly [EventTypes, EventTypes, EventTypes]
  | readonly [EventTypes, EventTypes, EventTypes, EventTypes];

export enum MediaTypes {
  IMAGE = 'Image',
  YOUTUBE = 'YouTubeLink',
}

export enum EventPlatforms {
  JKYog = 'JKYog',
  RKT = 'RKT',
  KrishnaBhagavadGita = 'Krishna Bhagavad Gita',
}

export type Banner = {
  data: {
    id: number;
    attributes: {
      url: string;
    };
  };
};

export type CollectionData = {
  id: number;
  attributes: StoryCollection;
};

export type StoryCollections = {
  data: CollectionData[];
};

export type StoryCollection = {
  CollectionTitle: string;
  CircleImageUrl: string;
  Description?: string;
  Language: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  LinkedStoryItems?: LinkedStoryItems;
};

export type LinkedStoryItem = {
  id: number;
  attributes: StoryItem;
};

export type LinkedStoryItems = {
  data: LinkedStoryItem[];
};

export type EventStory = {
  type: MediaTypes.IMAGE | MediaTypes.YOUTUBE;
  src?: string;
  title?: string;
  description?: string;
};

export type StoryItem = {
  Title: string;
  MediaType: MediaTypes.IMAGE | MediaTypes.YOUTUBE;
  ImageURL?: string;
  VideoURL?: string;
  Duration?: number;
  Language: string;
  LinkedStoryCollections: StoryCollection;
  Description?: string;
};

export type EventAttributes = {
  uuid: string;
  PricingType: PricingEventType;
  EventTitle: string;
  EventSubtitle: string;
  EventHighlights: string;
  EventDescription: string;
  ContactEmail: string;
  ContactPhoneNumber: string;
  TimeZone: string;
  WebsiteURL: string;
  Language: string;
  StartTime: Date;
  EndTime: Date;
  BannerURL: string;
  ImageURL: string;
  EventLocation: EventLocation;
  Venue: Venue;

  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date;

  EventURLSlug: string;

  ThankYouMessage: {
    Description: string;
    Banner: Banner;
  };
  HasIFrame: boolean;
  IsEvent: boolean;
  IsRegistration: boolean;
  RelatedEvents: {
    data: EventData[];
  };
  DisclaimerMessage: string;
  EventType: EventTypeTuple;

  HighlightsTitle: string;
  LTPBannerURL?: string;
  LTPSaintURL?: string;

  app_story_collections: StoryCollections;
  EventPlatform: EventPlatforms[];
  WhatsAppGroupUrl: string;
  HomepageImage?: string;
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
  Stream?: {
    id: number;
    StreamIFrame?: string;
    ChatIFrame?: string;
    Default?: boolean;
  };
  Sevas?: unknown[]; // Will be typed as Seva[] in components that use it
};

// Note: We're NOT defining Seva here to avoid type conflicts
// Import Seva from '@/pages-ui/donation-page/sevas-donations/types' instead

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
  LTProgramSchedule?: ScheduleDay[];
  TimeZone?: string;
  liveStreamSchedule?: LiveStreamScheduleItem[];
  LiveStreamTitle?: string;
  LiveStreamDescription?: string;
  EventSevas?: unknown[]; // Changed from any[] to unknown[]
  SponsorsInfo?: unknown; // Changed from any to unknown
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

export type Stat = {
  Name: string;
  Quantity: number;
};

export type UpcomingEvent = {
  BannerURL: string;
  ImageURL: string;
  EventTitle: string;
  EventLocation: string;
  StartTime: number;
  link?: string;
  tags?: ReactNode[];
  wrapperClassName?: string;
};

export type UpcomingEventData = {
  id: number;
  attributes: EventAttributes & {
    Country: string;
    City: string;
  };
};
