/**
 * Utility functions for event-related operations
 */

/**
 * Determines if an event is a weekly puja based on EndTime criteria
 * @param endTime - The end time of the event (can be null/undefined)
 * @returns true if the event is a weekly puja, false otherwise
 */
export const isWeeklyPuja = (endTime: string | null | undefined): boolean => {
  // If there's no EndTime, it's considered a weekly puja
  if (!endTime) {
    return true;
  }

  try {
    const endDate = new Date(endTime);
    const now = new Date();

    // Calculate the difference in days
    const timeDiff = endDate.getTime() - now.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

    // If EndTime is more than 30 days away, it's considered a weekly puja
    return daysDiff > 30;
  } catch (error) {
    // If there's an error parsing the date, default to false
    console.warn('Error parsing event end time:', error);
    return false;
  }
};
