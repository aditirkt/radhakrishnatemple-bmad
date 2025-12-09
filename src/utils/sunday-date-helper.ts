/**
 * Utility functions for Sunday date operations
 * Used for Weekly Satsang Mahaprasad sponsorship calendar
 */

/**
 * Gets the next Sunday from today
 * @returns Date object for the next Sunday
 */
export const getNextSunday = (): Date => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const dayOfWeek = today.getDay(); // 0 = Sunday, 1 = Monday, etc.
  const daysUntilSunday = dayOfWeek === 0 ? 7 : 7 - dayOfWeek; // If today is Sunday, get next week's Sunday
  
  const nextSunday = new Date(today);
  nextSunday.setDate(today.getDate() + daysUntilSunday);
  
  return nextSunday;
};

/**
 * Checks if a date string is a Sunday
 * @param dateString - Date string in YYYY-MM-DD format
 * @returns true if the date is a Sunday
 */
export const isSunday = (dateString: string): boolean => {
  try {
    const [year, month, day] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.getDay() === 0;
  } catch {
    return false;
  }
};

/**
 * Gets the minimum Sunday date for date picker (next available Sunday)
 * @returns Date string in YYYY-MM-DD format
 */
export const getMinSundayDate = (): string => {
  const nextSunday = getNextSunday();
  return nextSunday.toLocaleDateString('en-CA'); // Returns YYYY-MM-DD format
};

/**
 * Gets the next N Sundays starting from today
 * @param count - Number of Sundays to get (default: 12)
 * @returns Array of date strings in YYYY-MM-DD format
 */
export const getNextSundays = (count: number = 12): string[] => {
  const sundays: string[] = [];
  let currentDate = getNextSunday();
  
  for (let i = 0; i < count; i++) {
    sundays.push(currentDate.toLocaleDateString('en-CA'));
    
    // Move to next Sunday (add 7 days)
    currentDate = new Date(currentDate);
    currentDate.setDate(currentDate.getDate() + 7);
  }
  
  return sundays;
};

/**
 * Formats a date string for display
 * @param dateString - Date string in YYYY-MM-DD format
 * @returns Formatted string like "Sunday, January 14, 2024"
 */
export const formatSundayDate = (dateString: string): string => {
  try {
    const [year, month, day] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
};

/**
 * Formats a date string for short display
 * @param dateString - Date string in YYYY-MM-DD format
 * @returns Formatted string like "Jan 14"
 */
export const formatSundayDateShort = (dateString: string): string => {
  try {
    const [year, month, day] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
};

