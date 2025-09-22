// Event Ticket interface (for base ticket selection)
export interface EventTicket {
  id: number;
  type: string;
  name: string;
  minage: number;
  maxage: number;
  price: number;
  currency: string;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
}

// Event Addon interface (for additional services)
export interface EventAddon {
  id: number;
  title: string;
  description: string | null;
  usdPrice: string;
  inrPrice: string;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  createdAt: string;
  updatedAt: string;
}

// Ticket type categories for date logic
export type TicketType =
  | 'garba-workshop'
  | 'adult-pass'
  | 'kids-pass'
  | 'family-pass'
  | 'all-10-day-adult'
  | 'all-10-day-kids';

// Date selection interface
export interface DateSelection {
  startDate: string;
  endDate: string;
  selectedDates: string[];
  isDateRequired: boolean;
  isDateEditable: boolean;
}

// Selected base ticket interface
export interface SelectedBaseTicket {
  ticketId: number;
  ticketName: string;
  price: number;
  quantity: number;
  totalPrice: number;
  ticketType: TicketType;
}

// Selected addon interface
export interface SelectedAddon {
  addonId: number;
  addonTitle: string;
  price: number;
  quantity: number;
  totalPrice: number;
}

export interface FamilyMember {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  countryCode: string;
  age: number;
  ticketType?: string;
}

export interface KidsForm {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  isNotApplicable?: boolean;
}

export interface PrimaryRegistrant {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  countryCode: string;
  startDate: string;
  endDate: string;
  selectedDates: string[];
  age: number;
  kidsGarba: boolean;
  youthGarba: boolean;
  promoCode?: string;
}

export interface ValidationErrors {
  primary?: {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    city?: string;
    startDate?: string;
    endDate?: string;
    selectedDates?: string;
    age?: string;
    promoCode?: string;
  };
  family?: {
    [key: string]:
      | {
          firstName?: string;
          lastName?: string;
          email?: string;
          phone?: string;
          age?: string;
        }
      | undefined;
  };
  kids?: {
    [key: string]:
      | {
          firstName?: string;
          lastName?: string;
          age?: string;
        }
      | undefined;
  };
}
