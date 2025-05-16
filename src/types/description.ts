import { ReactNode } from 'react';
import { ContentComponent, VenueType } from './event';

// Define a more specific type for content items
export type ContentItem = {
  id?: string;
  Title: string;
  Description: string;
  Image?: {
    data?: {
      attributes?: { url?: string };
    };
  };
};

// Define the type for DescriptionSection props
export interface DescriptionProps {
  eventSlug?: string;
  eventData: {
    EventTitle: ReactNode;
    EventDescription: string;
    StartTime?: string;
    EndTime?: string | null;
    Venue?: VenueType;
    Content?: ContentComponent[];
  };
}

// Create a helper type for converting from EventData/EnhancedEventData to DescriptionProps
export type DescriptionData = {
  EventTitle: ReactNode;
  EventDescription: string;
  StartTime?: string;
  EndTime?: string | null;
  Venue?: VenueType;
  Content?: ContentComponent[];
};

// Create a helper function to prepare data for DescriptionSection
export function prepareDescriptionData(data: DescriptionData | undefined): DescriptionData {
  return {
    EventTitle: data?.EventTitle || 'Event', // Provide default values
    EventDescription: data?.EventDescription || '', // Convert to string
    StartTime: data?.StartTime,
    EndTime: data?.EndTime || null,
    Venue: data?.Venue,
    Content: data?.Content,
  };
}
