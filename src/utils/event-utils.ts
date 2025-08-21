import { parseISO } from 'date-fns';

/**
 * resolving conflicts
 * Utility functions for event-related operations
 */

/**
 * Determines if an event is a weekly puja based on EndTime and duration criteria
 * @param startTime - The start time of the event
 * @param endTime - The end time of the event (can be null/undefined)
 * @returns true if the event is a weekly puja, false otherwise
 */
export const isWeeklyPuja = (startTime: string, endTime: string | null | undefined): boolean => {
  // If there's no EndTime, it's considered a weekly puja
  if (!endTime) {
    return true;
  }

  try {
    const startDate = parseISO(startTime);
    const endDate = parseISO(endTime);

    // Calculate the difference in days between start and end dates
    const timeDiff = endDate.getTime() - startDate.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

    // If the duration from start to end is more than 30 days, it's considered a weekly puja
    return daysDiff > 30;
  } catch (error) {
    // If there's an error parsing the date, default to false
    console.warn('Error parsing event dates:', error);
    return false;
  }
};
