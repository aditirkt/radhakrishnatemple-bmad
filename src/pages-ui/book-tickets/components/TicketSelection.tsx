import React from 'react';

import { EventAddon, SelectedAddon, SelectedBaseTicket } from '../types';

interface TicketSelectionProps {
  tickets: EventAddon[];
  selectedTickets: SelectedAddon[];
  onTicketChange: (ticketId: number, quantity: number) => void;
  selectedBaseTicket: SelectedBaseTicket | null;
  onBaseTicketSelection: (ticketId: number) => void;
}

const TicketSelection: React.FC<TicketSelectionProps> = ({
  tickets,
  selectedTickets,
  onTicketChange,
  selectedBaseTicket,
  onBaseTicketSelection,
}) => {
  const getSelectedQuantity = (ticketId: number) => {
    const selectedTicket = selectedTickets.find((t) => t.addonId === ticketId);
    return selectedTicket ? selectedTicket.quantity : 0;
  };

  const handleTicketTypeChange = (ticketId: number) => {
    const currentQuantity = getSelectedQuantity(ticketId);
    const ticket = tickets.find((t) => t.id === ticketId);

    if (currentQuantity > 0) {
      onTicketChange(ticketId, 0);
    } else {
      onTicketChange(ticketId, 1);

      // If this is a Day Pass Adult or Kid ticket, automatically select the corresponding main ticket
      if (ticket && (ticket.title.toLowerCase().includes('adult') || ticket.title.toLowerCase().includes('kid'))) {
        // Only auto-select if this is a Day Pass addon (not All 10 Day Pass tickets)
        const isDayPassAddon = adultKidTickets.some((t) => t.id === ticketId);

        if (isDayPassAddon) {
          // For Day Pass tickets, we don't need to auto-select a base ticket
          // because Day Pass tickets are addons, not base tickets
          // The base ticket selection should be handled separately
        }
      }
    }
  };

  // Separate Adult and Kid tickets from other tickets (exclude All 10 Day Pass tickets)
  const adultKidTickets = tickets.filter(
    (ticket) =>
      (ticket.title.toLowerCase().includes('adult') || ticket.title.toLowerCase().includes('kid')) &&
      !ticket.title.toLowerCase().includes('all 11 day pass'),
  );

  // Separate Garba Workshop tickets (these will be handled in the separate Garba Workshop section)
  const garbaWorkshopTickets: EventAddon[] = []; // Empty array since workshops are handled separately

  const otherTickets = tickets.filter(
    (ticket) =>
      !ticket.title.toLowerCase().includes('adult') &&
      !ticket.title.toLowerCase().includes('kid') &&
      !ticket.title.toLowerCase().includes('garba workshop') &&
      !ticket.title.toLowerCase().includes('workshop'),
  );

  // Check if Day Pass is selected (either Adult or Kid is selected, or if we're in Day Pass mode)
  const isDayPassSelected =
    adultKidTickets.some((ticket) => getSelectedQuantity(ticket.id) > 0) ||
    (selectedBaseTicket !== null &&
      !selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass') &&
      !selectedBaseTicket.ticketName.toLowerCase().includes('family') &&
      !selectedBaseTicket.ticketName.toLowerCase().includes('garba workshop') &&
      !selectedBaseTicket.ticketName.toLowerCase().includes('workshop') &&
      (selectedBaseTicket.ticketName.toLowerCase().includes('adult') ||
        selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
        selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
        selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid'));

  // Check if Garba Workshop is selected as addon or base ticket
  const isGarbaWorkshopSelected =
    garbaWorkshopTickets.some((ticket) => getSelectedQuantity(ticket.id) > 0) ||
    (selectedBaseTicket &&
      (selectedBaseTicket.ticketName.toLowerCase().includes('garba workshop') ||
        selectedBaseTicket.ticketName.toLowerCase().includes('workshop')));

  const renderTicket = (ticket: EventAddon) => {
    const selectedQuantity = getSelectedQuantity(ticket.id);

    // Check if Adult or Kid addons should be disabled
    const isAll10DayPassSelected =
      selectedBaseTicket &&
      (selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass - adult') ||
        selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass - kids'));

    const isFamilyPassSelected = selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family');

    const isGarbaWorkshopSelected =
      selectedBaseTicket &&
      (selectedBaseTicket.ticketName.toLowerCase().includes('garba workshop') ||
        selectedBaseTicket.ticketName.toLowerCase().includes('workshop'));

    const isAdultOrKidAddon =
      ticket.title.toLowerCase().includes('adult') || ticket.title.toLowerCase().includes('kid');

    const isWorkshopAddon =
      ticket.title.toLowerCase().includes('garba workshop') || ticket.title.toLowerCase().includes('workshop');

    const shouldDisableAddon =
      (isAll10DayPassSelected || isFamilyPassSelected || isGarbaWorkshopSelected) && isAdultOrKidAddon;

    // Disable all addons except workshop when Garba Workshop is selected as base ticket
    const shouldDisableForWorkshop = isGarbaWorkshopSelected && !isWorkshopAddon;

    return (
      <div
        key={ticket.id}
        className={`flex items-center justify-between p-2 transition-all duration-200 ${
          shouldDisableAddon || shouldDisableForWorkshop
            ? 'cursor-not-allowed border border-white/5 bg-white/3 opacity-50'
            : selectedQuantity > 0
              ? 'border-l-2 border-purple-600 bg-purple-600/10'
              : 'hover:bg-white/5'
        }`}
        onClick={() => !(shouldDisableAddon || shouldDisableForWorkshop) && handleTicketTypeChange(ticket.id)}
      >
        <div className="flex items-center gap-3">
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
              className={`relative w-4 h-4 rounded border-2 transition-all duration-200 ${
                shouldDisableAddon || shouldDisableForWorkshop
                  ? 'border-purple-200 bg-white/5'
                  : selectedQuantity > 0
                    ? 'bg-purple-600 border-purple-600'
                    : 'border-purple-400 hover:border-purple-500'
              }`}
            >
              {selectedQuantity > 0 && (
                <svg
                  className="w-3 h-3 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </div>
          </div>

          <div>
            <h4
              className={`text-sm font-semibold ${shouldDisableAddon || shouldDisableForWorkshop ? 'text-white/50' : selectedQuantity > 0 ? 'text-white' : 'text-white/80'}`}
            >
              {ticket.title}
            </h4>
            <p
              className={`text-xs font-normal ${shouldDisableAddon || shouldDisableForWorkshop ? 'text-white/40' : selectedQuantity > 0 ? 'text-white/70' : 'text-white/50'}`}
            >
              ${ticket.usdPrice} per ticket
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`text-sm font-semibold ${shouldDisableAddon || shouldDisableForWorkshop ? 'text-white/50' : selectedQuantity > 0 ? 'text-white' : 'text-white/60'}`}
          >
            ${ticket.usdPrice}
          </span>

          {selectedQuantity > 0 && !(shouldDisableAddon || shouldDisableForWorkshop) && (
            <div className="flex items-center gap-1 bg-white/10 rounded px-2 py-1">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (selectedQuantity > 0) {
                    onTicketChange(ticket.id, selectedQuantity - 1);
                  }
                }}
                className="flex size-4 items-center justify-center rounded bg-white/20 text-xs font-semibold text-white hover:bg-white/30"
              >
                -
              </button>
              <span className="w-4 text-center text-white text-xs font-semibold">{selectedQuantity}</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onTicketChange(ticket.id, selectedQuantity + 1);
                }}
                disabled={selectedQuantity >= 10}
                className="flex size-4 items-center justify-center rounded bg-white/20 text-xs font-semibold text-white hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-3 mt-4">
      {/* Day Pass Group */}
      {adultKidTickets.length > 0 && (
        <div className="bg-white/5 rounded-lg border border-white/10 overflow-hidden">
          <div
            className="flex items-center gap-3 p-3 border-b border-white/10 cursor-pointer"
            onClick={() => {
              // When Day Pass radio is clicked, select the first available Adult ticket
              if (!isDayPassSelected) {
                const adultTicket = adultKidTickets.find((t) => t.title.toLowerCase().includes('adult'));
                if (adultTicket) {
                  onTicketChange(adultTicket.id, 1);
                }
              } else {
                // If Day Pass is already selected but we're clicking the radio again,
                // ensure we have at least one adult ticket selected
                const hasAdultTicket = adultKidTickets.some(
                  (t) => t.title.toLowerCase().includes('adult') && getSelectedQuantity(t.id) > 0,
                );
                if (!hasAdultTicket) {
                  const adultTicket = adultKidTickets.find((t) => t.title.toLowerCase().includes('adult'));
                  if (adultTicket) {
                    onTicketChange(adultTicket.id, 1);
                  }
                }
              }

              // Day Pass addon selection will be handled by the parent component
            }}
          >
            <div className="relative">
              <input
                type="radio"
                id="day-pass-radio"
                name="baseTicketType"
                checked={isDayPassSelected}
                onChange={() => {
                  // When Day Pass radio is clicked, select the first available Adult ticket
                  if (!isDayPassSelected) {
                    const adultTicket = adultKidTickets.find((t) => t.title.toLowerCase().includes('adult'));
                    if (adultTicket) {
                      onTicketChange(adultTicket.id, 1);
                    }
                  } else {
                    // If Day Pass is already selected but we're clicking the radio again,
                    // ensure we have at least one adult ticket selected
                    const hasAdultTicket = adultKidTickets.some(
                      (t) => t.title.toLowerCase().includes('adult') && getSelectedQuantity(t.id) > 0,
                    );
                    if (!hasAdultTicket) {
                      const adultTicket = adultKidTickets.find((t) => t.title.toLowerCase().includes('adult'));
                      if (adultTicket) {
                        onTicketChange(adultTicket.id, 1);
                      }
                    }
                  }

                  // Day Pass addon selection will be handled by the parent component
                }}
                className="hidden"
              />
              <div
                className={`flex items-center justify-center w-4 h-4 rounded-full border transition-all duration-300 ${
                  isDayPassSelected
                    ? 'bg-gradient-to-r from-purple-500 to-purple-600 border-purple-500 text-white'
                    : 'border-purple-400/40 hover:border-purple-400/60'
                }`}
              >
                {isDayPassSelected && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
              </div>
            </div>
            <label htmlFor="day-pass-radio" className="text-base font-medium text-white cursor-pointer">
              Day Pass
            </label>
          </div>

          {/* Adult and Kid checkboxes */}
          <div>{adultKidTickets.sort((a, b) => a.id - b.id).map((ticket) => renderTicket(ticket))}</div>
        </div>
      )}

      {/* Garba Workshop Group */}
      {garbaWorkshopTickets.length > 0 && (
        <div className="bg-white/5 rounded-lg border border-white/10 overflow-hidden">
          <div className="flex items-center gap-3 p-3 border-b border-white/10">
            <div className="relative">
              <input
                type="radio"
                id="garba-workshop-radio"
                name="baseTicketType"
                checked={!!isGarbaWorkshopSelected}
                onChange={() => {
                  // When Garba Workshop radio is clicked, toggle workshop selection
                  if (isGarbaWorkshopSelected) {
                    // If already selected, deselect it
                    if (
                      selectedBaseTicket &&
                      (selectedBaseTicket.ticketName.toLowerCase().includes('garba workshop') ||
                        selectedBaseTicket.ticketName.toLowerCase().includes('workshop'))
                    ) {
                      // If it's selected as base ticket, deselect the base ticket
                      onBaseTicketSelection(0);
                    } else {
                      // If it's selected as addon, deselect the addon
                      const workshopTicket = garbaWorkshopTickets.find((t) => getSelectedQuantity(t.id) > 0);
                      if (workshopTicket) {
                        onTicketChange(workshopTicket.id, 0);
                      }
                    }
                  } else {
                    // If not selected, select the first available workshop ticket as addon
                    const workshopTicket = garbaWorkshopTickets.find((t) =>
                      t.title.toLowerCase().includes('garba workshop'),
                    );
                    if (workshopTicket) {
                      onTicketChange(workshopTicket.id, 1);
                    }
                  }
                }}
                className="hidden"
              />

              <div
                className={`flex items-center justify-center w-4 h-4 rounded-full border transition-all duration-300 ${
                  isGarbaWorkshopSelected
                    ? 'bg-gradient-to-r from-primary to-primaryLight border-primary text-black'
                    : 'border-white/40'
                }`}
              >
                {isGarbaWorkshopSelected && <div className="w-1.5 h-1.5 bg-black rounded-full"></div>}
              </div>
            </div>
            <label htmlFor="garba-workshop-radio" className="text-base font-medium text-white cursor-pointer">
              Garba Workshop
            </label>
          </div>

          {/* Garba Workshop tickets */}
          <div>{garbaWorkshopTickets.sort((a, b) => a.id - b.id).map((ticket) => renderTicket(ticket))}</div>
        </div>
      )}

      {/* Other tickets */}
      {otherTickets.length > 0 && (
        <div className="bg-white/5 rounded-lg border border-white/10 overflow-hidden">
          {otherTickets.sort((a, b) => a.id - b.id).map((ticket) => renderTicket(ticket))}
        </div>
      )}
    </div>
  );
};

export default TicketSelection;
