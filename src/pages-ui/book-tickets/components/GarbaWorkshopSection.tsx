import React from 'react';

import { EventTicket, EventAddon, SelectedBaseTicket, SelectedAddon } from '../types';
import { GARBA_WORKSHOP_DATES } from '../utils/date-logic';

interface GarbaWorkshopSectionProps {
  baseTickets: EventTicket[];
  addons: EventAddon[];
  selectedBaseTicket: SelectedBaseTicket | null;
  selectedAddons: SelectedAddon[];
  selectedDates: string[];
  onBaseTicketSelection: (ticketId: number) => void;
  onTicketChange: (ticketId: number, quantity: number) => void;
  onDateChange: (field: string, value: string | string[]) => void;
}

const GarbaWorkshopSection: React.FC<GarbaWorkshopSectionProps> = ({
  baseTickets,
  addons,
  selectedBaseTicket,
  selectedAddons,
  selectedDates,
  onBaseTicketSelection,
  onTicketChange,
  onDateChange,
}) => {
  // Find Garba Workshop base tickets
  const garbaWorkshopBaseTickets = baseTickets.filter(
    (ticket) => ticket.name.toLowerCase().includes('garba workshop') || ticket.name.toLowerCase().includes('workshop'),
  );

  // Find Garba Workshop addons
  const garbaWorkshopAddons = addons.filter(
    (addon) => addon.title.toLowerCase().includes('garba workshop') || addon.title.toLowerCase().includes('workshop'),
  );

  // Check if Garba Workshop is selected
  const isGarbaWorkshopSelected =
    (selectedBaseTicket &&
      (selectedBaseTicket.ticketName.toLowerCase().includes('garba workshop') ||
        selectedBaseTicket.ticketName.toLowerCase().includes('workshop'))) ||
    garbaWorkshopAddons.some((addon) => selectedAddons.some((selected) => selected.addonId === addon.id));

  const getSelectedQuantity = (ticketId: number) => {
    const selectedTicket = selectedAddons.find((t) => t.addonId === ticketId);
    return selectedTicket ? selectedTicket.quantity : 0;
  };

  const handleGarbaDateToggle = (date: string) => {
    const newSelectedDates = selectedDates.includes(date)
      ? selectedDates.filter((d) => d !== date)
      : [...selectedDates, date];

    onDateChange('selectedDates', newSelectedDates);
  };

  // Workshop dates from the date logic utility
  const workshopDates = GARBA_WORKSHOP_DATES.map((date, index) => ({
    date,
    time: '6:00 PM onwards',
    title: `Garba Workshop - Day ${index + 1}`,
  }));

  if (garbaWorkshopBaseTickets.length === 0 && garbaWorkshopAddons.length === 0) {
    return null;
  }

  return (
    <div className="mb-8 hidden" id="garba-workshop-section">
      <div className="bg-white/5 rounded-lg border border-white/20 overflow-hidden">
        {/* Header */}
        <div className="bg-primary/10 border-b border-primary/30 p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">Workshop Tickets</h2>
            </div>
          </div>
        </div>

        {/* Base Ticket Selection */}
        {garbaWorkshopBaseTickets.length > 0 && (
          <div className="p-4 border-b border-white/10">
            <div className="space-y-3 ">
              {garbaWorkshopBaseTickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="relative transition-all duration-300 p-3 rounded-lg cursor-pointer"
                  onClick={() => {
                    onBaseTicketSelection(ticket.id);
                    // Auto-check the corresponding addon when Garba Workshop base ticket is selected
                    if (garbaWorkshopAddons.length > 0) {
                      const addon = garbaWorkshopAddons[0];
                      const currentQuantity = getSelectedQuantity(addon.id);
                      if (currentQuantity === 0) {
                        onTicketChange(addon.id, 1);
                      }
                    }
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative mt-0.5">
                      <input
                        type="radio"
                        id={`garba-base-ticket-${ticket.id}`}
                        name="garbaBaseTicketType"
                        checked={selectedBaseTicket?.ticketId === ticket.id}
                        onChange={() => {
                          onBaseTicketSelection(ticket.id);
                          // Auto-check the corresponding addon when Garba Workshop base ticket is selected
                          if (garbaWorkshopAddons.length > 0) {
                            const addon = garbaWorkshopAddons[0];
                            const currentQuantity = getSelectedQuantity(addon.id);
                            if (currentQuantity === 0) {
                              onTicketChange(addon.id, 1);
                            }
                          }
                        }}
                        className="hidden"
                      />
                      <div
                        className={`flex items-center justify-center w-4 h-4 rounded-full border transition-all duration-300 ${
                          selectedBaseTicket?.ticketId === ticket.id
                            ? 'bg-primary border-primary text-black'
                            : 'border-white/40'
                        }`}
                      >
                        {selectedBaseTicket?.ticketId === ticket.id && (
                          <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
                        )}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-base font-medium text-white">{ticket.name}</h4>
                        <span className="bg-primary/20 text-primary text-xs px-2 py-1 rounded-full border border-primary/40">
                          ticket per adult
                        </span>
                      </div>
                      <p className="text-white/80 text-sm mt-1">Learn traditional Garba dance</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-white">${ticket.price}</p>
                      <p className="text-white/70 text-sm">per ticket</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Addon Selection */}
        {garbaWorkshopAddons.length > 0 && isGarbaWorkshopSelected && (
          <div className="p-4 border-b border-white/10">
            <div className="space-y-2">
              {garbaWorkshopAddons.map((addon) => {
                const selectedQuantity = getSelectedQuantity(addon.id);
                return (
                  <div
                    key={addon.id}
                    className={`flex items-center justify-between p-2 transition-all duration-200 rounded-lg ${
                      selectedQuantity > 0 ? 'bg-primary/10' : 'hover:bg-white/5'
                    }`}
                    onClick={() => onTicketChange(addon.id, selectedQuantity > 0 ? 0 : 1)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <input
                          type="checkbox"
                          id={`garba-addon-${addon.id}`}
                          name="garbaAddonType"
                          checked={selectedQuantity > 0}
                          onChange={() => onTicketChange(addon.id, selectedQuantity > 0 ? 0 : 1)}
                          className="hidden"
                        />
                        <div
                          className={`w-4 h-4 rounded border-2 transition-all duration-200 ${
                            selectedQuantity > 0 ? 'bg-primary border-primary' : 'border-white/30 hover:border-white/50'
                          }`}
                        >
                          {selectedQuantity > 0 && (
                            <svg className="w-3 h-3 text-white mt-0.5 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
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
                        <h4 className="text-sm font-semibold text-white">Add More Adults</h4>
                        <p className="text-xs font-normal text-white/70">${addon.usdPrice} per ticket</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {selectedQuantity > 0 && (
                        <div className="flex items-center gap-1 bg-white/10 rounded px-2 py-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (selectedQuantity > 0) {
                                onTicketChange(addon.id, selectedQuantity - 1);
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
                              onTicketChange(addon.id, selectedQuantity + 1);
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
              })}
            </div>
          </div>
        )}

        {/* Workshop Schedule Section */}
        {isGarbaWorkshopSelected && (
          <div id="garba-workshop-dates" className="p-4">
            <h3 className="text-lg font-semibold text-white mb-3">Workshop Schedule</h3>
            <div className="space-y-3">
              <p className="text-white/80 text-sm">Select the workshop dates you&apos;d like to attend:</p>
              <div className="grid grid-cols-1 gap-2">
                {workshopDates.map((workshop) => {
                  const isSelected = selectedDates.includes(workshop.date);
                  return (
                    <label
                      key={workshop.date}
                      className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                        isSelected
                          ? 'bg-primary/10 border-primary/30'
                          : 'bg-white/5 border-white/20 hover:border-white/30'
                      }`}
                    >
                      <input
                        type="checkbox"
                        id={`workshop-date-${workshop.date}`}
                        name="workshop-dates"
                        checked={isSelected}
                        onChange={() => handleGarbaDateToggle(workshop.date)}
                        className="w-4 h-4 text-primary bg-white border-gray-300 rounded focus:ring-primary focus:ring-2"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm font-medium text-white">{workshop.title}</h4>
                            <p className="text-xs text-white/70 mt-1">
                              {new Date(workshop.date + 'T00:00:00').toLocaleDateString('en-US', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric',
                              })}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-primary">{workshop.time}</p>
                            <p className="text-xs text-white/60">Evening session</p>
                          </div>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
              <p className="text-white/60 text-xs">You can select one or both workshop dates.</p>
            </div>
            <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm text-white/80">
                <span className="font-semibold">Note:</span> No prior dance experience required.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GarbaWorkshopSection;
