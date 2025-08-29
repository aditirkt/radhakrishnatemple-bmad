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

// Selected base ticket interface
export interface SelectedBaseTicket {
  ticketId: number;
  ticketName: string;
  price: number;
  quantity: number;
  totalPrice: number;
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
}

export interface PrimaryRegistrant {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  countryCode: string;
  joinWhatsApp: boolean;
  startDate: string;
  endDate: string;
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
  };
  family?: {
    [key: string]:
      | {
          firstName?: string;
          lastName?: string;
          email?: string;
          phone?: string;
        }
      | undefined;
  };
}
