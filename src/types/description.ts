import { ReactNode } from 'react';

// Define the type for DescriptionSection props
export interface DescriptionProps {
  eventSlug?: string;
  eventData: {
    EventTitle: ReactNode;
    EventDescription: string;
    StartTime?: string;
    EndTime?: string | null;
    Venue?: {
      city: string;
      address: string;
      country: {
        name: string;
        shortName: string;
      };
      latitude: number;
      longitude: number;
    };
    Content?: Array<any>; // Update with proper content type if available
  };
}

// Create a helper type for converting from EventData/EnhancedEventData to DescriptionProps
export type DescriptionData = {
  EventTitle: ReactNode;
  EventDescription: string;
  StartTime?: string;
  EndTime?: string | null;
  Venue?: {
    city: string;
    address: string;
    country: {
      name: string;
      shortName: string;
    };
    latitude: number;
    longitude: number;
  };
  Content?: Array<any>;
};

// Create a helper function to prepare data for DescriptionSection
export function prepareDescriptionData(data: any): DescriptionData {
  return {
    EventTitle: data.EventTitle || 'Event', // Provide default values
    EventDescription: data.EventDescription || '', // Convert to string
    StartTime: data.StartTime,
    EndTime: data.EndTime || null,
    Venue: data.Venue,
    Content: data.Content,
  };
}
