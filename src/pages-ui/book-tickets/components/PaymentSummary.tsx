import React from 'react';

import { PrimaryRegistrant, SelectedBaseTicket, SelectedAddon, EventAddon } from '../types';

interface PaymentSummaryProps {
  primaryRegistrant: PrimaryRegistrant;
  selectedBaseTicket: SelectedBaseTicket | null;
  selectedAddons: SelectedAddon[];
  addons: EventAddon[];
  getTotalPrice: () => number;
  totalAmount: number | null;
  isSubmitting: boolean;
  onBack: () => void;
  onProceedToPayment: () => void;
}

const PaymentSummary: React.FC<PaymentSummaryProps> = ({
  primaryRegistrant,
  selectedBaseTicket,
  selectedAddons,
  addons,
  getTotalPrice,
  totalAmount,
  isSubmitting,
  onBack,
  onProceedToPayment,
}) => {
  // Calculate number of days between start and end date
  const calculateDays = (startDate: string, endDate: string): number => {
    if (!startDate || !endDate) return 1; // Default to 1 day if dates are not selected

    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end.getTime() - start.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1; // +1 to include both start and end days

    return Math.max(1, daysDiff); // Ensure at least 1 day
  };

  const days = calculateDays(primaryRegistrant.startDate, primaryRegistrant.endDate);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-marcellus font-bold text-white mb-2">Payment Summary</h2>
        <p className="text-primaryDark text-sm">Review your registration details</p>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-300 overflow-hidden">
        {/* Registration Details */}
        <div className="p-4 border-b border-gray-300">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 bg-primaryDark/10 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-primaryDark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h3 className="text-base font-medium text-black">Registration Details</h3>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-gray-600">Name</span>
              <p className="font-medium text-black">
                {primaryRegistrant.firstName} {primaryRegistrant.lastName}
              </p>
            </div>
            <div>
              <span className="text-gray-600">Email</span>
              <p className="font-medium text-black">{primaryRegistrant.email}</p>
            </div>
            <div>
              <span className="text-gray-600">Phone</span>
              <p className="font-medium text-black">{primaryRegistrant.phone}</p>
            </div>
            <div>
              <span className="text-gray-600">City</span>
              <p className="font-medium text-black">{primaryRegistrant.city}</p>
            </div>
          </div>
        </div>

        {/* Date Range */}
        {(primaryRegistrant.startDate || primaryRegistrant.endDate) && (
          <div className="p-4 border-b border-gray-300">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-primaryDark/10 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-primaryDark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-base font-medium text-black">Event Dates</h3>
            </div>
            <div className="text-sm text-gray-600">
              {primaryRegistrant.startDate && primaryRegistrant.endDate ? (
                <p>
                  <span className="font-medium">From:</span>{' '}
                  {new Date(primaryRegistrant.startDate + 'T00:00:00').toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}{' '}
                  <br />
                  <span className="font-medium">To:</span>{' '}
                  {new Date(primaryRegistrant.endDate + 'T00:00:00').toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}{' '}
                  <br />
                  <span className="font-medium">Duration:</span> {days} {days === 1 ? 'day' : 'days'}
                </p>
              ) : (
                <p className="text-gray-500">No dates selected</p>
              )}
            </div>
          </div>
        )}

        {/* Selected Events */}
        <div className="p-4 border-b border-gray-300">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 bg-primaryDark/10 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-primaryDark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                />
              </svg>
            </div>
            <h3 className="text-base font-medium text-black">Selected Events</h3>
          </div>

          <div className="space-y-3">
            {/* Combined Ticket Quantities */}
            {(() => {
              const ticketSummary = new Map<
                string,
                { quantity: number; price: number; name: string; isMain: boolean }
              >();

              // Add main ticket
              if (selectedBaseTicket) {
                const key: string = selectedBaseTicket.ticketName.toLowerCase();
                const addonData = addons.find((a) => a.title.toLowerCase() === key);
                if (addonData) {
                  // For main tickets, always use quantity 1 (the base ticket itself)
                  // The addon quantity is handled separately below
                  ticketSummary.set(key, {
                    quantity: 1,
                    price: selectedBaseTicket.price,
                    name: selectedBaseTicket.ticketName,
                    isMain: true,
                  });
                }
              }

              // Add other addons (not the main ticket type)
              selectedAddons.forEach((addon) => {
                const addonData = addons.find((a) => a.id === addon.addonId);
                if (!addonData) return;

                const key: string = addon.addonTitle.toLowerCase();
                const price = parseFloat(addonData.usdPrice);

                // Skip if this is the main ticket type (already added above)
                if (selectedBaseTicket && key === selectedBaseTicket.ticketName.toLowerCase()) {
                  return;
                }

                // Skip addons that match the main ticket type (to avoid double counting)
                const isAdultMainTicket =
                  selectedBaseTicket &&
                  selectedBaseTicket.ticketName.toLowerCase().includes('adult') &&
                  !selectedBaseTicket.ticketName.toLowerCase().includes('all 10 day pass');

                const isKidsMainTicket =
                  selectedBaseTicket &&
                  (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
                    selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
                    selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid');

                const isGarbaWorkshopMainTicket =
                  selectedBaseTicket &&
                  (selectedBaseTicket.ticketName.toLowerCase().includes('garba workshop') ||
                    selectedBaseTicket.ticketName.toLowerCase().includes('workshop'));

                // Skip adult addons when the main ticket is already an adult ticket
                if (isAdultMainTicket && addon.addonTitle.toLowerCase().includes('adult')) {
                  return; // Skip this addon
                }

                // Skip kids addons when the main ticket is already a kids ticket
                if (
                  isKidsMainTicket &&
                  (addon.addonTitle.toLowerCase().includes('kids') ||
                    addon.addonTitle.toLowerCase().includes('child') ||
                    addon.addonTitle.toLowerCase().trim() === 'kid')
                ) {
                  return; // Skip this addon
                }

                // Skip garba workshop addons when the main ticket is already a garba workshop ticket
                if (
                  isGarbaWorkshopMainTicket &&
                  (addon.addonTitle.toLowerCase().includes('garba workshop') ||
                    addon.addonTitle.toLowerCase().includes('workshop'))
                ) {
                  return; // Skip this addon
                }

                if (ticketSummary.has(key)) {
                  // Combine with existing ticket type
                  const existing = ticketSummary.get(key);
                  if (existing) {
                    existing.quantity += addon.quantity;
                  }
                } else {
                  // Add new ticket type
                  ticketSummary.set(key, {
                    quantity: addon.quantity,
                    price: price,
                    name: addon.addonTitle,
                    isMain: false,
                  });
                }
              });

              // Display combined quantities
              return Array.from(ticketSummary.values()).map((ticket) => (
                <div
                  key={ticket.name}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-all duration-200"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primaryDark/10 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-primaryDark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 text-base">{ticket.name}</h4>
                      <p className="text-gray-500 text-sm">Quantity: {ticket.quantity}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    {(() => {
                      // Check if this is a fixed-price ticket (All 10 Day Pass, Garba Workshop, etc.)
                      const isFixedPriceTicket =
                        ticket.name.toLowerCase().includes('all 10 day pass') ||
                        ticket.name.toLowerCase().includes('garba workshop') ||
                        ticket.name.toLowerCase().includes('workshop');

                      // Check if this is a day-based ticket (adult, kids, or family)
                      // But exclude fixed-price tickets that might contain these words
                      const isDayBasedTicket =
                        !isFixedPriceTicket &&
                        (ticket.name.toLowerCase().includes('adult') ||
                          ticket.name.toLowerCase().includes('kids') ||
                          ticket.name.toLowerCase().includes('child') ||
                          ticket.name.toLowerCase().trim() === 'kid' ||
                          ticket.name.toLowerCase().includes('family'));

                      if (isDayBasedTicket) {
                        // Multiply day-based tickets by days
                        const totalPrice = ticket.quantity * ticket.price * days;
                        return (
                          <>
                            <p className="text-lg font-bold text-primaryDark">${totalPrice}</p>
                            <p className="text-gray-500 text-sm">
                              ${ticket.price} × {ticket.quantity} × {days} days
                            </p>
                          </>
                        );
                      } else {
                        // For fixed-price tickets (All 10 Day Pass, workshops, etc.), use price as-is
                        return (
                          <>
                            <p className="text-lg font-bold text-primaryDark">${ticket.quantity * ticket.price}</p>
                            <p className="text-gray-500 text-sm">${ticket.price} each</p>
                          </>
                        );
                      }
                    })()}
                  </div>
                </div>
              ));
            })()}
          </div>
        </div>

        {/* Total and Actions */}
        <div className="p-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-medium text-black">Total Amount:</span>
            <span className="text-2xl font-bold text-primaryDark">
              ${totalAmount !== null ? totalAmount : getTotalPrice()}
            </span>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onBack}
              className="flex-1 px-4 py-2 border border-gray-300 text-black font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              ← Back
            </button>
            <button
              onClick={onProceedToPayment}
              disabled={isSubmitting}
              className="flex-1 px-4 py-2 bg-primaryDark text-white font-medium rounded-lg hover:bg-primaryDark/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Processing...' : `Pay $${totalAmount !== null ? totalAmount : getTotalPrice()}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary;
