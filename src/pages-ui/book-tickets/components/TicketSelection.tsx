import React from 'react';

import { EventAddon, SelectedAddon, SelectedBaseTicket } from '../types';

interface TicketSelectionProps {
  tickets: EventAddon[];
  selectedTickets: SelectedAddon[];
  onTicketChange: (ticketId: number, quantity: number) => void;
  selectedBaseTicket: SelectedBaseTicket | null;
}

const TicketSelection: React.FC<TicketSelectionProps> = ({
  tickets,
  selectedTickets,
  onTicketChange,
  selectedBaseTicket,
}) => {
  const getSelectedQuantity = (ticketId: number) => {
    const selectedTicket = selectedTickets.find((t) => t.addonId === ticketId);
    return selectedTicket ? selectedTicket.quantity : 0;
  };

  const handleTicketTypeChange = (ticketId: number) => {
    const currentQuantity = getSelectedQuantity(ticketId);
    if (currentQuantity > 0) {
      onTicketChange(ticketId, 0);
    } else {
      onTicketChange(ticketId, 1);
    }
  };

  return (
    <div className="space-y-3">
      {tickets
        .sort((a, b) => a.id - b.id)
        .map((ticket) => {
          // Only consider it a main ticket type if it's an exact match and not a special pass
          const isMainTicketType =
            selectedBaseTicket &&
            ticket.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase() &&
            !ticket.title.toLowerCase().includes('all 10 day') &&
            !ticket.title.toLowerCase().includes('family pass');
          const selectedQuantity = getSelectedQuantity(ticket.id);

          // Check if Adult or Kid addons should be disabled
          const isAll10DayPassSelected =
            selectedBaseTicket &&
            (selectedBaseTicket.ticketName.toLowerCase().includes('all 10 day pass - adult') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('all 10 day pass - kids'));

          const isAdultOrKidAddon =
            ticket.title.toLowerCase().includes('adult') || ticket.title.toLowerCase().includes('kid');

          const shouldDisableAddon = isAll10DayPassSelected && isAdultOrKidAddon;

          return (
            <div
              key={ticket.id}
              className={`relative transition-all duration-300 p-3 rounded-lg ${
                shouldDisableAddon
                  ? 'cursor-not-allowed bg-white/3 border border-white/5 opacity-50'
                  : selectedQuantity > 0
                    ? 'cursor-pointer bg-white/10 border border-primary/30'
                    : 'cursor-pointer bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/8'
              }`}
              onClick={() => !shouldDisableAddon && handleTicketTypeChange(ticket.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <input
                      type="checkbox"
                      id={`ticket-${ticket.id}`}
                      name="ticketType"
                      checked={selectedQuantity > 0}
                      onChange={() => handleTicketTypeChange(ticket.id)}
                      className="hidden"
                    />
                    <div
                      className={`flex items-center justify-center w-4 h-4 rounded border transition-all duration-300 ${
                        shouldDisableAddon
                          ? 'border-white/20 bg-white/5'
                          : selectedQuantity > 0
                            ? 'bg-primary border-primary text-black'
                            : 'border-white/40'
                      }`}
                    >
                      {selectedQuantity > 0 && (
                        <svg className="w-2.5 h-2.5 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </div>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className={`text-base font-medium ${shouldDisableAddon ? 'text-white/50' : 'text-white'}`}>
                        {ticket.title}
                      </h4>
                      {shouldDisableAddon && (
                        <span className="bg-gray-500/20 text-gray-400 text-xs px-2 py-1 rounded-full border border-gray-500/40">
                          Disabled
                        </span>
                      )}
                      {(ticket.title.toLowerCase().includes('garba workshop') ||
                        ticket.title.toLowerCase().includes('workshop')) &&
                        !shouldDisableAddon && (
                          <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded-full border border-blue-500/40">
                            1 Adult
                          </span>
                        )}
                    </div>
                    <p className={`text-sm ${shouldDisableAddon ? 'text-white/40' : 'text-white/70'}`}>
                      ${ticket.usdPrice} per ticket
                    </p>
                    {ticket.description && (
                      <p className={`text-xs mt-1 italic ${shouldDisableAddon ? 'text-white/30' : 'text-white/60'}`}>
                        {ticket.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <p className={`text-xl font-bold ${shouldDisableAddon ? 'text-white/50' : 'text-white'}`}>
                      ${ticket.usdPrice}
                    </p>
                  </div>

                  {selectedQuantity > 0 && !shouldDisableAddon && (
                    <div className="flex items-center space-x-2 bg-white/10 rounded px-2 py-1">
                      {ticket.title !== 'Family Pass' && (
                        <>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (selectedQuantity > (isMainTicketType ? 1 : 0)) {
                                onTicketChange(ticket.id, selectedQuantity - 1);
                              }
                            }}
                            disabled={selectedQuantity <= (isMainTicketType ? 1 : 0)}
                            className="w-5 h-5 rounded bg-white/20 hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-white font-bold transition-colors text-sm"
                          >
                            -
                          </button>
                          <span className="w-6 text-center text-white font-semibold text-sm">{selectedQuantity}</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onTicketChange(ticket.id, selectedQuantity + 1);
                            }}
                            disabled={selectedQuantity >= 10}
                            className="w-5 h-5 rounded bg-white/20 hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-white font-bold transition-colors text-sm"
                          >
                            +
                          </button>
                        </>
                      )}
                      {ticket.title === 'Family Pass' && (
                        <span className="text-white/70 text-sm">Family Pass Selected</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default TicketSelection;
