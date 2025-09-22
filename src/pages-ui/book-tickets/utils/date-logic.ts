import { TicketType, DateSelection } from '../types';

// Available dates for Garba Workshop
export const GARBA_WORKSHOP_DATES = ['2025-09-13', '2025-09-20'];

// Date range for Adult, Kids, and Family Pass tickets
export const PASS_TICKET_START_DATE = '2025-09-21';
export const PASS_TICKET_END_DATE = '2025-10-01';

// Date range for Day Pass addons (Adult/Kid tickets as addons)
export const DAY_PASS_END_DATE = '2025-09-21';

// Date range for 10-Day Pass tickets
export const TEN_DAY_START_DATE = '2025-09-21';
export const TEN_DAY_END_DATE = '2025-10-01';

// Function to determine ticket type from ticket name
export const getTicketType = (ticketName: string): TicketType => {
  const name = ticketName.toLowerCase().trim();

  if (name.includes('garba') && name.includes('workshop')) {
    return 'garba-workshop';
  } else if (name.includes('11-day') || name.includes('11 day') || name.includes('all 11 day')) {
    if (name.includes('adult')) {
      return 'all-10-day-adult';
    } else if (name.includes('kids') || name.includes('kid')) {
      return 'all-10-day-kids';
    }
  } else if (name.includes('adult')) {
    return 'adult-pass';
  } else if (name.includes('kids') || name.includes('kid')) {
    return 'kids-pass';
  } else if (name.includes('family')) {
    return 'family-pass';
  }

  // Default fallback
  return 'adult-pass';
};

// Function to get date selection rules based on ticket type
export const getDateSelectionRules = (ticketType: TicketType): DateSelection => {
  switch (ticketType) {
    case 'garba-workshop':
      return {
        startDate: '',
        endDate: '',
        selectedDates: [],
        isDateRequired: true,
        isDateEditable: true,
      };

    case 'adult-pass':
    case 'kids-pass':
    case 'family-pass':
      return {
        startDate: '',
        endDate: '',
        selectedDates: [],
        isDateRequired: true,
        isDateEditable: true,
      };

    case 'all-10-day-adult':
    case 'all-10-day-kids':
      return {
        startDate: TEN_DAY_START_DATE,
        endDate: TEN_DAY_END_DATE,
        selectedDates: [],
        isDateRequired: false, // Dates are auto-set
        isDateEditable: false, // Dates cannot be changed
      };

    default:
      return {
        startDate: '',
        endDate: '',
        selectedDates: [],
        isDateRequired: false,
        isDateEditable: true,
      };
  }
};

// Function to validate dates based on ticket type
export const validateDatesForTicket = (
  ticketType: TicketType,
  startDate: string,
  endDate: string,
  selectedDates: string[],
): { isValid: boolean; message: string } => {
  switch (ticketType) {
    case 'garba-workshop': {
      if (selectedDates.length === 0) {
        return { isValid: false, message: 'Please select at least one date for Garba Workshop' };
      }

      // Check if all selected dates are valid Garba Workshop dates
      const invalidDates = selectedDates.filter((date) => !GARBA_WORKSHOP_DATES.includes(date));
      if (invalidDates.length > 0) {
        return { isValid: false, message: 'Garba Workshop is only available on September 13 and September 20' };
      }

      return { isValid: true, message: '' };
    }

    case 'adult-pass':
    case 'kids-pass':
    case 'family-pass': {
      if (startDate && endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        const minStart = new Date(PASS_TICKET_START_DATE);
        const maxEnd = new Date(PASS_TICKET_END_DATE);

        if (start < minStart || end > maxEnd) {
          return {
            isValid: false,
            message: `Dates must be between ${PASS_TICKET_START_DATE} and ${PASS_TICKET_END_DATE}`,
          };
        }

        if (start > end) {
          return { isValid: false, message: 'Start date must be before or equal to end date' };
        }
      } else {
        return { isValid: false, message: 'Please select start and end dates' };
      }

      // Validate workshop dates if any are selected
      if (selectedDates.length > 0) {
        const invalidWorkshopDates = selectedDates.filter((date) => !GARBA_WORKSHOP_DATES.includes(date));
        if (invalidWorkshopDates.length > 0) {
          return { isValid: false, message: 'Garba Workshop is only available on September 13 and September 20' };
        }
      }

      return { isValid: true, message: '' };
    }

    case 'all-10-day-adult':
    case 'all-10-day-kids': {
      // Validate workshop dates if any are selected
      if (selectedDates.length > 0) {
        const invalidWorkshopDates = selectedDates.filter((date) => !GARBA_WORKSHOP_DATES.includes(date));
        if (invalidWorkshopDates.length > 0) {
          return { isValid: false, message: 'Garba Workshop is only available on September 13 and September 20' };
        }
      }
      // Dates are auto-set, no validation needed
      return { isValid: true, message: '' };
    }

    default:
      return { isValid: true, message: '' };
  }
};

// Function to get available dates for date picker based on ticket type
export const getAvailableDatesForPicker = (ticketType: TicketType) => {
  // Get current date in YYYY-MM-DD format
  const today = new Date().toLocaleDateString('en-CA');

  // Maximum date is October 1st, 2025
  const maxDate = '2025-10-01';

  // For garba workshop, filter out past dates from available dates
  const availableGarbaDates = GARBA_WORKSHOP_DATES.filter((date) => date >= today);

  switch (ticketType) {
    case 'garba-workshop':
      return {
        min: today,
        max: maxDate,
        availableDates: availableGarbaDates,
      };

    case 'adult-pass':
    case 'kids-pass':
    case 'family-pass':
      return {
        min: today,
        max: maxDate,
        availableDates: [],
      };

    case 'all-10-day-adult':
    case 'all-10-day-kids':
      return {
        min: today,
        max: maxDate,
        availableDates: [],
      };

    default:
      return {
        min: today,
        max: maxDate,
        availableDates: [],
      };
  }
};

// Function to get date range description for display
export const getDateRangeDescription = (ticketType: TicketType): string => {
  switch (ticketType) {
    case 'garba-workshop':
      return '';

    case 'adult-pass':
    case 'kids-pass':
    case 'family-pass':
      return 'Available dates: September 21 - October 1, 2025';

    case 'all-10-day-adult':
    case 'all-10-day-kids':
      return 'Fixed dates: September 21 – October 1, 2025 (11-day pass)';

    default:
      return '';
  }
};
