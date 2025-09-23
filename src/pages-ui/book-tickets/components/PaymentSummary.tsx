import React from 'react';

import { PrimaryRegistrant, SelectedBaseTicket, SelectedAddon, EventAddon, EventTicket } from '../types';

interface PaymentSummaryProps {
  primaryRegistrant: PrimaryRegistrant;
  selectedBaseTicket: SelectedBaseTicket | null;
  selectedAddons: SelectedAddon[];
  addons: EventAddon[];
  baseTickets: EventTicket[];
  getTotalPrice: () => number;
  getTotalPriceWithDiscount?: () => number;
  totalAmount: number | null;
  isSubmitting: boolean;
  onBack: () => void;
  onProceedToPayment: () => void;
  all11DayPassCounters?: { adult: number; kids: number };
  all11DayPassCheckboxes?: { adult: boolean; kids: boolean };
  // Promocode props
  promocodeData?: {
    isValid: boolean;
    data: {
      id: number;
      promocode: string;
      quantity: number;
      type: 'percentage' | 'flat';
      applyToTotal: boolean;
      discount: number;
      ticketType: string;
      expirationDate: string;
      usageQuantity: number;
    } | null;
    error: string | null;
  };
  isPromocodeApplied?: boolean;
}

const PaymentSummary: React.FC<PaymentSummaryProps> = ({
  primaryRegistrant,
  selectedBaseTicket,
  selectedAddons,
  addons,
  baseTickets,
  getTotalPrice,
  getTotalPriceWithDiscount,
  totalAmount,
  isSubmitting,
  onBack,
  onProceedToPayment,
  all11DayPassCounters = { adult: 1, kids: 1 },
  all11DayPassCheckboxes = { adult: false, kids: false },
  promocodeData,
  isPromocodeApplied = false,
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
              <p className="font-medium text-black">
                {primaryRegistrant.countryCode}
                {primaryRegistrant.phone}
              </p>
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
                    month: 'short',
                    day: 'numeric',
                  })}{' '}
                  <br />
                  <span className="font-medium">To:</span>{' '}
                  {new Date(primaryRegistrant.endDate + 'T00:00:00').toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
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

        {/* Garba Workshop Dates */}
        {primaryRegistrant.selectedDates && primaryRegistrant.selectedDates.length > 0 && (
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
              <h3 className="text-base font-medium text-black">Garba Workshop Dates</h3>
            </div>
            <div className="text-sm text-gray-600">
              <p>
                <span className="font-medium">Selected Dates:</span>{' '}
                {primaryRegistrant.selectedDates
                  .map((date) =>
                    new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    }),
                  )
                  .join(', ')}
              </p>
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
            {/* Base Ticket */}
            {selectedBaseTicket &&
              selectedBaseTicket.ticketName !== 'Adult' &&
              selectedBaseTicket.ticketName !== 'Kid' &&
              selectedBaseTicket.ticketName !== 'Garba Workshop' && (
                <div className="space-y-3">
                  {/* Show both adult and kids tickets when both checkboxes are selected */}
                  {selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass') &&
                  all11DayPassCheckboxes.adult &&
                  all11DayPassCheckboxes.kids ? (
                    <>
                      {/* Adult Ticket */}
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-primaryDark/10 rounded-full flex items-center justify-center">
                            <svg
                              className="w-5 h-5 text-primaryDark"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                              />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 text-base">All 11 Day Pass - Adult</h4>
                            <p className="text-gray-500 text-sm">Quantity: {all11DayPassCounters.adult}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          {(() => {
                            const adultTicket = baseTickets.find(
                              (t) =>
                                t.name.toLowerCase().includes('all 11 day pass') &&
                                t.name.toLowerCase().includes('adult'),
                            );
                            const adultPrice = adultTicket ? adultTicket.price : selectedBaseTicket.price;
                            return (
                              <>
                                <p className="text-lg font-bold text-primaryDark">
                                  ${adultPrice * all11DayPassCounters.adult}
                                </p>
                                <p className="text-gray-500 text-sm">${adultPrice} each</p>
                              </>
                            );
                          })()}
                        </div>
                      </div>

                      {/* Kids Ticket */}
                      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-primaryDark/10 rounded-full flex items-center justify-center">
                            <svg
                              className="w-5 h-5 text-primaryDark"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                              />
                            </svg>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 text-base">All 11 Day Pass - Kids</h4>
                            <p className="text-gray-500 text-sm">Quantity: {all11DayPassCounters.kids}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          {(() => {
                            const kidsTicket = baseTickets.find(
                              (t) =>
                                t.name.toLowerCase().includes('all 11 day pass') &&
                                t.name.toLowerCase().includes('kids'),
                            );
                            const kidsPrice = kidsTicket ? kidsTicket.price : selectedBaseTicket.price;
                            return (
                              <>
                                <p className="text-lg font-bold text-primaryDark">
                                  ${kidsPrice * all11DayPassCounters.kids}
                                </p>
                                <p className="text-gray-500 text-sm">${kidsPrice} each</p>
                              </>
                            );
                          })()}
                        </div>
                      </div>
                    </>
                  ) : (
                    /* Regular single ticket display */
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primaryDark/10 rounded-full flex items-center justify-center">
                          <svg
                            className="w-5 h-5 text-primaryDark"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 text-base">{selectedBaseTicket.ticketName}</h4>
                          {selectedBaseTicket.ticketType === 'family-pass' && (
                            <p className="text-gray-500 text-sm">Family Pass • {days} days</p>
                          )}
                          {selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass') && (
                            <p className="text-gray-500 text-sm">
                              {selectedBaseTicket.ticketName.toLowerCase().includes('adult') && (
                                <span>Quantity: {all11DayPassCounters.adult}</span>
                              )}
                              {selectedBaseTicket.ticketName.toLowerCase().includes('kids') && (
                                <span>Quantity: {all11DayPassCounters.kids}</span>
                              )}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-primaryDark">
                          $
                          {selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass')
                            ? (() => {
                                if (selectedBaseTicket.ticketName.toLowerCase().includes('adult')) {
                                  return selectedBaseTicket.price * all11DayPassCounters.adult;
                                } else {
                                  return selectedBaseTicket.price * all11DayPassCounters.kids;
                                }
                              })()
                            : selectedBaseTicket.price}
                        </p>
                        <p className="text-gray-500 text-sm">
                          {selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass')
                            ? `$${selectedBaseTicket.price} each`
                            : selectedBaseTicket.ticketType === 'family-pass'
                              ? 'Family Pass'
                              : 'Fixed Price'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

            {/* Addon Tickets */}
            {selectedAddons.map((addon) => {
              const addonData = addons.find((a) => a.id === addon.addonId);
              if (!addonData) return null;

              const price = parseFloat(addonData.usdPrice);
              const totalPrice = addon.quantity * price;

              // Check if this is a day-based ticket (Day Pass addons)
              const isDayBasedTicket =
                (addonData.title.toLowerCase().includes('adult') ||
                  addonData.title.toLowerCase().includes('kids') ||
                  addonData.title.toLowerCase().includes('child') ||
                  addonData.title.toLowerCase().trim() === 'kid') &&
                !addonData.title.toLowerCase().includes('family');

              // Check if this is a family pass addon
              const isFamilyPassAddon = addonData.title.toLowerCase().includes('family');

              // Check if this is a fixed-price ticket
              const isFixedPriceTicket =
                addonData.title.toLowerCase().includes('all 11 day pass') ||
                addonData.title.toLowerCase().includes('workshop') ||
                addonData.title.toLowerCase().includes('dandiya');

              const isGarbaWorkshopAddon =
                addonData.title.toLowerCase().includes('garba workshop') ||
                addonData.title.toLowerCase().includes('workshop');
              return (
                <div
                  key={addon.addonId}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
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
                      <h4 className="font-semibold text-gray-900 text-base">{addon.addonTitle}</h4>
                      <p className="text-gray-500 text-sm">
                        {isFamilyPassAddon ? 'Family Pass Addon' : `Quantity: ${addon.quantity}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    {isDayBasedTicket ? (
                      <>
                        <p className="text-lg font-bold text-primaryDark">${totalPrice * days}</p>
                        <p className="text-gray-500 text-sm">
                          ${price} × {addon.quantity} × {days} days
                        </p>
                      </>
                    ) : isFamilyPassAddon ? (
                      <>
                        <p className="text-lg font-bold text-primaryDark">${totalPrice}</p>
                        <p className="text-gray-500 text-sm">${price} each (Family)</p>
                      </>
                    ) : isGarbaWorkshopAddon ? (
                      <>
                        <p className="text-lg font-bold text-primaryDark">${totalPrice}</p>
                        <p className="text-gray-500 text-sm">
                          ${price} each x {addon.quantity} (Adult) × {primaryRegistrant.selectedDates.length} days
                        </p>
                      </>
                    ) : isFixedPriceTicket ? (
                      <>
                        <p className="text-lg font-bold text-primaryDark">${totalPrice}</p>
                        <p className="text-gray-500 text-sm">${price} each</p>
                      </>
                    ) : (
                      <>
                        <p className="text-lg font-bold text-primaryDark">${totalPrice}</p>
                        <p className="text-gray-500 text-sm">${price} each</p>
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Show message if no tickets selected */}
            {!selectedBaseTicket && selectedAddons.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>No tickets selected</p>
              </div>
            )}
          </div>
        </div>

        {/* Total and Actions */}
        <div className="p-4">
          {/* Promocode discount display */}
          {isPromocodeApplied && promocodeData?.isValid && promocodeData.data && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-green-800">Promocode Applied:</span>
                <span className="text-sm font-bold text-green-800">{promocodeData.data.promocode}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-green-700">
                  Discount (
                  {promocodeData.data.type === 'percentage'
                    ? `${promocodeData.data.discount}%`
                    : `$${promocodeData.data.discount}`}
                  ):
                </span>
                <span className="text-sm font-bold text-green-800">
                  -${getTotalPrice() - (getTotalPriceWithDiscount?.() || getTotalPrice())}
                </span>
              </div>
            </div>
          )}

          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-medium text-black">Total Amount:</span>
            <div className="text-right">
              {isPromocodeApplied && promocodeData?.isValid && promocodeData.data ? (
                <div>
                  <span className="text-lg text-gray-500 line-through mr-2">
                    ${totalAmount !== null ? totalAmount : getTotalPrice()}
                  </span>
                  <span className="text-2xl font-bold text-primaryDark">
                    ${getTotalPriceWithDiscount?.() || getTotalPrice()}
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-bold text-primaryDark">
                  ${totalAmount !== null ? totalAmount : getTotalPrice()}
                </span>
              )}
            </div>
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
              {`Pay $${getTotalPriceWithDiscount?.() || (totalAmount !== null ? totalAmount : getTotalPrice())}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary;
