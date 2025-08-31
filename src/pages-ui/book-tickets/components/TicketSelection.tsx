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
          const isMainTicketType =
            selectedBaseTicket && ticket.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase();
          const selectedQuantity = getSelectedQuantity(ticket.id);

          return (
            <div
              key={ticket.id}
              className={`relative transition-all duration-300 p-3 rounded-lg ${
                selectedQuantity > 0
                  ? 'cursor-pointer bg-white/10 border border-primary/30'
                  : 'cursor-pointer bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/8'
              }`}
              onClick={() => handleTicketTypeChange(ticket.id)}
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
                        selectedQuantity > 0 ? 'bg-primary border-primary text-black' : 'border-white/40'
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
                      <h4 className="text-base font-medium text-white">{ticket.title}</h4>
                    </div>
                    <p className="text-white/70 text-sm">${ticket.usdPrice} per ticket</p>
                    {ticket.description && <p className="text-white/60 text-xs mt-1 italic">{ticket.description}</p>}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <p className="text-xl font-bold text-white">${ticket.usdPrice}</p>
                  </div>

                  {selectedQuantity > 0 && (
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
