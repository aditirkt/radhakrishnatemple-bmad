'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

import { getEventBySlug, getEnhancedEventBySlug } from '@/api/events';

import { EventState, EventContextType, EventData, EnhancedEventData } from '@/types/event';

// Initial empty state
const initialEventState: EventState = {
  EventDescription: '',
  EventSubtitle: '',
  StartTime: '',
  EndTime: null,
  Venue: undefined,
  isLoading: true,
  error: null,
  uuid: '',
  EventTitle: '',
  IsRegistration: false,
  BannerURL: '',
  WhatsAppGroupUrl: null,
  ContactEmail: '',
  ContactPhoneNumber: '',
  Content: [],
};

// Create context
const EventContext = createContext<EventContextType | undefined>(undefined);

// Props for context provider
interface EventProviderProps {
  children: ReactNode;
  eventSlug: string;
  initialData?: EventData | EnhancedEventData; // Support both data types
}

// Function to transform EventData to EventState
const convertToEventState = (data: EventData | EnhancedEventData): EventState => ({
  ...data,
  isLoading: false,
  error: null,
});

// Event provider component
export const EventProvider: React.FC<EventProviderProps> = ({ children, eventSlug, initialData }) => {
  const [eventData, setEventData] = useState<EventState>(
    initialData ? convertToEventState(initialData) : initialEventState,
  );

  // Function to fetch event data - use enhanced version if available
  const fetchEventData = async () => {
    if (!eventSlug) {
      setEventData({
        ...initialEventState,
        isLoading: false,
        error: 'No event specified',
      });
      return;
    }

    // Skip fetching if initialData was already provided
    if (initialData) {
      return;
    }

    setEventData((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      // Try to use the enhanced fetch first
      let data: EventData | EnhancedEventData | null;

      try {
        data = await getEnhancedEventBySlug(eventSlug);
      } catch (enhancedError) {
        console.error('Error with enhanced fetch, falling back to standard fetch:', enhancedError);
        // Fall back to standard fetch if enhanced fetch fails
        data = await getEventBySlug(eventSlug);
      }

      if (data) {
        setEventData(convertToEventState(data));
      } else {
        setEventData({
          ...initialEventState,
          isLoading: false,
          error: `Event "${eventSlug}" not found`,
        });
      }
    } catch (error) {
      console.error('Error fetching event data:', error);
      setEventData({
        ...initialEventState,
        isLoading: false,
        error: 'Failed to load event data. Please try again later.',
      });
    }
  };

  // Fetch data on mount or slug change
  useEffect(() => {
    // Fix the floating promise by using an immediately invoked async function
    void (async () => {
      await fetchEventData();
    })();
  }, [eventSlug]); // eslint-disable-line react-hooks/exhaustive-deps

  // Check if we have a valid event
  const isValidEvent = Boolean(eventData.EventTitle && !eventData.error);

  // Context value
  const value: EventContextType = {
    eventData,
    refreshEvent: fetchEventData,
    isValidEvent,
  };

  return <EventContext.Provider value={value}>{children}</EventContext.Provider>;
};

// Custom hook to use event context
export const useEvent = (): EventContextType => {
  const context = useContext(EventContext);
  if (context === undefined) {
    throw new Error('useEvent must be used within an EventProvider');
  }
  return context;
};
