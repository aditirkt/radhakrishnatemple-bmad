import { create } from 'zustand';

import { toast } from 'react-toastify';

import { Ticket, getTickets } from '../api/event-registration/get-tickets';
import { DiscountType, PromocodeInfo } from '../api/event-registration/check-promocode';

export enum CurrencyCode {
  USD = 'usd',
  INR = 'inr',
}

export enum TicketType {
  CHILDREN = 'children',
  ADULT = 'adult',
  SENIOR = 'senior',
  ONLINE = 'online',
}

type EventRegistrationStore = {
  totalPrice: number;
  countTotalPrice: (tickets: Ticket[], fields: [string, any[]]) => void;
  discount: number;
  discountType: DiscountType;
  tickets: Ticket[];
  usdTickets: Ticket[];
  inrTickets: Ticket[];
  ticketsFetched: boolean;
  ticketsWithDiscount: Ticket[];
  usdTicketsWithDiscount: Ticket[];
  inrTicketsWithDiscount: Ticket[];
  chosenTickets: string[];
  fetchTickets: (uuid: string | null, pricing: string | null) => void;
  // applyTicketsDiscount: (discount: { discount: PromocodeInfo['discount']; type: PromocodeInfo['type'] }) => void;
  resetDiscount: () => void;
  setDiscount: (discount: { discount: PromocodeInfo['discount']; type: PromocodeInfo['type'] }) => void;
  switchTickets: (isIndian: boolean) => void;
};

const initialStore = {
  totalPrice: 0,
  discount: 0,
  discountType: DiscountType.PERCENTAGE,
  ticketsFetched: false,
  tickets: [],
  usdTickets: [],
  inrTickets: [],
  ticketsWithDiscount: [],
  usdTicketsWithDiscount: [],
  inrTicketsWithDiscount: [],
  chosenTickets: [],
};

export const countTotal = (tickets: Ticket[], chosenTickets: string[]): number => {
  const ticketPrices = tickets.map(({ name, price }) => ({
    name,
    price,
  }));

  return chosenTickets.reduce((acc, curr) => {
    if (curr) {
      const priceOfCurrentTicket = ticketPrices.filter(({ name }) => curr === name)[0]?.price;
      acc += priceOfCurrentTicket || 0;
    }

    return acc;
  }, 0);
};

export const countPercantegeDiscount = (tickets: Ticket[], discount: number): Ticket[] => {
  return tickets.map((ticket) => {
    const priceWithDiscount = ticket.price * ((100 - discount) / 100);
    return {
      ...ticket,
      price: priceWithDiscount >= 0 ? priceWithDiscount : 0,
    };
  });
};

export const countFlatDiscount = (tickets: Ticket[], discount: number): Ticket[] => {
  return tickets.map((ticket) => {
    const priceWithDiscount = ticket.price - discount;
    return {
      ...ticket,
      price: priceWithDiscount >= 0 ? priceWithDiscount : 0,
    };
  });
};

export const useEventRegistrationStore = create<EventRegistrationStore>((set, get) => ({
  ...initialStore,
  countTotalPrice(tickets, fields) {
    const chosenTickets = [fields?.[0], ...(fields?.[1].map((field) => field.ticketType) || [])].filter(
      (ticket) => ticket,
    );

    set({ chosenTickets });

    const totalPrice = countTotal(tickets, chosenTickets);

    set({ totalPrice });
  },
  async fetchTickets(uuid, pricing) {
    set({ ticketsFetched: false });
    if (pricing === 'free') {
      set({
        tickets: [],
        ticketsWithDiscount: [],
        usdTicketsWithDiscount: [],
        inrTicketsWithDiscount: [],
        ticketsFetched: true,
      });
    }
    if (uuid && pricing === 'paid') {
      try {
        const [{ data: usdTickets }, { data: inrTickets }] = await Promise.all([
          getTickets(uuid, CurrencyCode.USD),
          getTickets(uuid, CurrencyCode.INR),
        ]);

        const availableUsdTickets = usdTickets.filter((ticket) => ticket.availableQuantity);
        const availableInrTickets = inrTickets.filter((ticket) => ticket.availableQuantity);

        set({
          tickets: availableUsdTickets,
          usdTickets: availableUsdTickets,
          inrTickets: availableInrTickets,
          ticketsWithDiscount: availableUsdTickets,
          usdTicketsWithDiscount: availableUsdTickets,
          inrTicketsWithDiscount: availableInrTickets,
          ticketsFetched: true,
        });
      } catch (error) {
        toast.error((error as Error).message || 'Something went wrong!');
      }
    }
  },
  // applyTicketsDiscount({ discount, type }) {
  //   const tickets = get().tickets;
  //   const usdTickets = get().usdTickets;
  //   const inrTickets = get().inrTickets;
  //   const chosenTickets = get().chosenTickets;
  //
  //   let ticketsWithDiscount = tickets;
  //   let usdTicketsWithDiscount = usdTickets;
  //   let inrTicketsWithDiscount = inrTickets;
  //
  //   if (type === DiscountType.PERCENTAGE) {
  //     ticketsWithDiscount = countPercantegeDiscount(tickets, discount);
  //     usdTicketsWithDiscount = countPercantegeDiscount(usdTicketsWithDiscount, discount);
  //     inrTicketsWithDiscount = countPercantegeDiscount(inrTicketsWithDiscount, discount);
  //   }
  //
  //   if (type === DiscountType.FLAT) {
  //     ticketsWithDiscount = countFlatDiscount(tickets, discount);
  //     usdTicketsWithDiscount = countFlatDiscount(usdTicketsWithDiscount, discount);
  //     inrTicketsWithDiscount = countFlatDiscount(inrTicketsWithDiscount, discount);
  //   }
  //
  //   const totalPrice = countTotal(ticketsWithDiscount, chosenTickets);
  //
  //   set({
  //     totalPrice,
  //     ticketsWithDiscount,
  //     usdTicketsWithDiscount,
  //     inrTicketsWithDiscount,
  //     discount,
  //     discountType: type,
  //   });
  // },
  setDiscount: ({ discount, type }) => {
    set({ discount, discountType: type });
  },
  resetDiscount: () => {
    set({ discount: 0 });
  },
  switchTickets: (isIndian: boolean) => {
    const usdTickets = get().usdTickets;
    const inrTickets = get().inrTickets;
    const usdTicketsWithDiscount = get().usdTicketsWithDiscount;
    const inrTicketsWithDiscount = get().inrTicketsWithDiscount;

    if (isIndian) {
      set({ tickets: inrTickets, ticketsWithDiscount: inrTicketsWithDiscount });
    } else {
      set({ tickets: usdTickets, ticketsWithDiscount: usdTicketsWithDiscount });
    }
  },
}));
