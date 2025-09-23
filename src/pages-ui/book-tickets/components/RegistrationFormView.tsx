import React, { useState, useEffect } from 'react';

import {
  EventTicket,
  EventAddon,
  SelectedBaseTicket,
  SelectedAddon,
  FamilyMember,
  KidsForm,
  PrimaryRegistrant,
  ValidationErrors,
} from '../types';

import RegistrantForm from './RegistrantForm';
import KidsFormComponent from './KidsForm';
import TicketSelection from './TicketSelection';
import DateSelectionSection from './DateSelectionSection';
import GarbaWorkshopSection from './GarbaWorkshopSection';

interface RegistrationFormViewProps {
  isLoadingTickets: boolean;
  ticketError: string;
  baseTickets: EventTicket[];
  addons: EventAddon[];
  selectedBaseTicket: SelectedBaseTicket | null;
  selectedAddons: SelectedAddon[];
  primaryRegistrant: PrimaryRegistrant;
  familyMembers: FamilyMember[];
  kidsForms: KidsForm[];
  validationErrors: ValidationErrors;
  isSubmitting: boolean;
  onBaseTicketSelection: (ticketId: number) => void;
  onTicketChange: (ticketId: number, quantity: number) => void;
  onPrimaryChange: (id: string, field: string, value: string | boolean) => void;
  onDateChange: (field: string, value: string | string[]) => void;
  onFamilyMemberChange: (id: string, field: string, value: string | boolean) => void;
  onRemoveFamilyMember: (id: string) => void;
  onKidsFormChange: (id: string, field: string, value: string | number | boolean) => void;
  onRemoveKidsForm: (id: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  getTotalPrice: () => number;
  getTotalPriceWithDiscount?: () => number;
  getRequiredFamilyMemberCount: () => number;
  onEnsureFamilyMembers: () => void;
  onAll11DayPassCounterChange: (ticketType: 'adult' | 'kids', quantity: number) => void;
  all11DayPassCounters?: { adult: number; kids: number };
  onAll11DayPassCheckboxChange: (ticketType: 'adult' | 'kids', checked: boolean) => void;
  all11DayPassCheckboxes?: { adult: boolean; kids: boolean };
  isWithinGarbaDateRange?: (startDate: string, endDate: string) => boolean;
  hasKidsGarbaDates?: (startDate: string, endDate: string) => boolean;
  hasYouthGarbaDates?: (startDate: string, endDate: string) => boolean;
  hasKidsInAgeRange?: () => boolean;
  hasYouthInAgeRange?: () => boolean;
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
  onPromocodeApply?: (applied: boolean) => void;
}

const RegistrationFormView: React.FC<RegistrationFormViewProps> = ({
  isLoadingTickets,
  ticketError,
  baseTickets,
  addons,
  selectedBaseTicket,
  selectedAddons,
  primaryRegistrant,
  familyMembers,
  kidsForms,
  validationErrors,
  isSubmitting,
  onBaseTicketSelection,
  onTicketChange,
  onPrimaryChange,
  onDateChange,
  onFamilyMemberChange,
  onRemoveFamilyMember: _onRemoveFamilyMember, // eslint-disable-line @typescript-eslint/no-unused-vars
  onKidsFormChange,
  onRemoveKidsForm: _onRemoveKidsForm, // eslint-disable-line @typescript-eslint/no-unused-vars
  onSubmit,
  getTotalPrice,
  getTotalPriceWithDiscount,
  getRequiredFamilyMemberCount,
  onEnsureFamilyMembers,
  onAll11DayPassCounterChange,
  all11DayPassCounters = { adult: 1, kids: 1 },
  onAll11DayPassCheckboxChange,
  all11DayPassCheckboxes = { adult: false, kids: false },
  isWithinGarbaDateRange,
  hasKidsGarbaDates,
  hasYouthGarbaDates,
  hasKidsInAgeRange,
  hasYouthInAgeRange,
  promocodeData,
  isPromocodeApplied = false,
  onPromocodeApply,
}) => {
  // Check if any tickets are selected
  const hasSelectedTickets = selectedBaseTicket || selectedAddons.length > 0;

  // State for All 11 Day Pass counters - separate for Adult and Kids
  const [all11DayPassAdultCounter, setAll11DayPassAdultCounter] = useState(1);
  const [all11DayPassKidsCounter, setAll11DayPassKidsCounter] = useState(1);

  // Reset counters when a different ticket is selected
  useEffect(() => {
    if (selectedBaseTicket && !selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass')) {
      setAll11DayPassAdultCounter(1);
      setAll11DayPassKidsCounter(1);
    }
  }, [selectedBaseTicket]);

  // Sync local counter state with parent state when it changes
  useEffect(() => {
    setAll11DayPassAdultCounter(all11DayPassCounters.adult);
    setAll11DayPassKidsCounter(all11DayPassCounters.kids);
  }, [all11DayPassCounters]);

  // Unselect Garba checkboxes when they are hidden
  useEffect(() => {
    // Check if dates fall within Garba range
    const isWithinGarbaRange =
      isWithinGarbaDateRange?.(primaryRegistrant.startDate, primaryRegistrant.endDate) ?? false;

    // Check if specific Garba dates are selected
    const hasKidsDates = hasKidsGarbaDates?.(primaryRegistrant.startDate, primaryRegistrant.endDate) ?? false;
    const hasYouthDates = hasYouthGarbaDates?.(primaryRegistrant.startDate, primaryRegistrant.endDate) ?? false;

    // Check if there are people in the right age ranges
    const hasKids = hasKidsInAgeRange?.() ?? false;
    const hasYouth = hasYouthInAgeRange?.() ?? false;

    // Check if any All 11 Day Pass ticket is selected
    const hasAll11DayPass =
      selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');

    // Check if All 11 Day Pass - Adult is selected
    const hasAll11DayPassAdult = hasAll11DayPass && selectedBaseTicket.ticketName.toLowerCase().includes('adult');

    // Check if family pass is selected (either as base ticket or addon)
    const hasFamilyPass =
      (selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family')) ||
      selectedAddons.some((addon) => {
        const addonData = addons.find((a) => a.id === addon.addonId);
        return addonData && addonData.title.toLowerCase().includes('family');
      });

    // Determine if checkboxes should be shown and enabled
    const showKidsGarba =
      hasAll11DayPass ||
      (hasFamilyPass && isWithinGarbaRange && hasKidsDates) ||
      (isWithinGarbaRange && hasKidsDates && hasKids);
    const showYouthGarba =
      hasAll11DayPassAdult ||
      (hasFamilyPass && isWithinGarbaRange && hasYouthDates) ||
      (isWithinGarbaRange && hasYouthDates && hasYouth);

    // Unselect checkboxes when they are hidden
    if (!showKidsGarba && primaryRegistrant.kidsGarba) {
      onPrimaryChange('primary', 'kidsGarba', false);
    }
    if (!showYouthGarba && primaryRegistrant.youthGarba) {
      onPrimaryChange('primary', 'youthGarba', false);
    }
  }, [
    primaryRegistrant.startDate,
    primaryRegistrant.endDate,
    primaryRegistrant.kidsGarba,
    primaryRegistrant.youthGarba,
    familyMembers,
    kidsForms,
    selectedBaseTicket,
    selectedAddons,
    addons,
    isWithinGarbaDateRange,
    hasKidsGarbaDates,
    hasYouthGarbaDates,
    hasKidsInAgeRange,
    hasYouthInAgeRange,
    onPrimaryChange,
  ]);
  return (
    <>
      {/* Compact Event Information */}
      <div className="mb-8 bg-gradient-to-br from-primary/10 via-primaryLight/5 to-primaryDark/10 rounded-2xl p-6 border border-primary/20 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Age Groups */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full"></div>
              Age Groups
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-2 px-3 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 rounded-lg">
                <span className="text-white font-medium">Youth</span>
                <span className="text-amber-200 font-bold">11-20 years</span>
              </div>
              <div className="flex items-center justify-between py-2 px-3 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-lg">
                <span className="text-white font-medium">Kids</span>
                <span className="text-orange-200 font-bold">3-10 years</span>
              </div>
              <div className="flex items-center justify-between py-2 px-3 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-lg">
                <span className="text-white font-medium">Under 3</span>
                <span className="text-green-200 font-bold">Free (no registration)</span>
              </div>
            </div>
          </div>

          {/* Garba Schedule */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full"></div>
              Garba Schedule
            </h3>
            <div className="space-y-3 text-sm">
              <div className="py-2 px-3">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full"></div>
                  <span className="text-amber-200 font-bold">Youth Garba</span>
                </div>
                <p className="text-white/80 text-xs ml-5 mt-1">23rd (Tue) & 25th (Thu) • 6:30-7:30pm</p>
              </div>

              <div className="py-2 px-3">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-red-400 rounded-full"></div>
                  <span className="text-orange-200 font-bold">Kids Garba</span>
                </div>
                <p className="text-white/80 text-xs ml-5 mt-1">22nd (Mon) & 24th (Wed) • 6:30-7:30pm</p>
              </div>
            </div>
          </div>

          {/* Important Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full"></div>
              Important Info
            </h3>
            <div className="space-y-3 text-sm">
              <div className="py-2 px-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-lg">
                <p className="text-white text-xs flex items-center gap-2">
                  <span className="text-cyan-300">•</span> Arrive 15 minutes early
                </p>
                <p className="text-white text-xs flex items-center gap-2 mt-1">
                  <span className="text-cyan-300">•</span> Regular Garba starts at 7:30pm
                </p>
                <p className="text-white text-xs flex items-center gap-2 mt-1 font-semibold bg-yellow-500/20 px-2 py-1 rounded border border-yellow-400/40">
                  <span className="text-yellow-300">⚠</span> Valid ticket required for Garba Hall entry
                </p>
              </div>
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg p-3 border border-purple-400/30">
                <p className="text-xs text-white">
                  <strong className="text-pink-300">Coming on 22nd/24th?</strong> Kids encouraged to attend Kids Garba.
                  <br />
                  <strong className="text-pink-300">Coming on 23rd/25th?</strong> Youth encouraged to attend Youth
                  Garba.
                  <br />
                  <span className="text-purple-200 font-semibold">Tick checkbox below if attending.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col md:gap-20 md:flex-row md:items-stretch">
        {/* Left Column - Ticket Selection and Date Selection */}
        <div className="w-full md:w-1/2 flex flex-col">
          {/* Garba Workshop Section */}
          <div className="mb-8">
            <GarbaWorkshopSection
              baseTickets={baseTickets}
              addons={addons}
              selectedBaseTicket={selectedBaseTicket}
              selectedAddons={selectedAddons}
              selectedDates={primaryRegistrant.selectedDates}
              onBaseTicketSelection={onBaseTicketSelection}
              onTicketChange={onTicketChange}
              onDateChange={onDateChange}
            />
          </div>

          {/* Ticket Selection */}
          <div className="mb-8">
            {isLoadingTickets ? (
              <div className="bg-white/5 rounded-lg p-4">
                <div className="flex items-center justify-center py-6">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  <span className="ml-3 text-white">Loading tickets...</span>
                </div>
              </div>
            ) : ticketError ? (
              <div className="bg-red-500/10 rounded-lg p-4">
                <div className="text-center py-3">
                  <p className="text-red-300 mb-2">{ticketError}</p>
                  <button
                    onClick={() => window.location.reload()}
                    className="bg-red-500/20 hover:bg-red-500/30 text-red-200 px-3 py-1.5 rounded transition-colors"
                  >
                    Retry
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-purple-500/10 via-purple-600/5 to-purple-700/10 rounded-lg p-4 border border-purple-400/20">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full"></div>
                  Select Tickets
                </h3>
                <div className="space-y-3">
                  {baseTickets
                    .sort((a, b) => a.id - b.id)
                    .map((ticket) => {
                      // Hide only exact Adult and Kid main tickets - they will be shown in addons section
                      // Don't hide All 10 Day Pass tickets
                      const isExactAdultOrKidMainTicket =
                        (ticket.name.toLowerCase() === 'adult' || ticket.name.toLowerCase() === 'kid') &&
                        !ticket.name.toLowerCase().includes('all 11 day pass');

                      // Hide Garba Workshop base tickets - they will be shown in the grouped addons section
                      const isGarbaWorkshopBaseTicket =
                        ticket.name.toLowerCase().includes('garba workshop') ||
                        ticket.name.toLowerCase().includes('workshop');

                      if (isExactAdultOrKidMainTicket || isGarbaWorkshopBaseTicket) {
                        return null;
                      }

                      // Check if this is an All 11 Day Pass ticket
                      const isAll11DayPass = ticket.name.toLowerCase().includes('all 11 day pass');
                      const isAdultTicket = ticket.name.toLowerCase().includes('adult');
                      const isKidsTicket = ticket.name.toLowerCase().includes('kids');

                      return (
                        <div
                          key={ticket.id}
                          className={`relative transition-all duration-300 p-3 rounded-lg border ${
                            isAll11DayPass
                              ? `cursor-default ${
                                  (isAdultTicket && all11DayPassCheckboxes.adult) ||
                                  (isKidsTicket && all11DayPassCheckboxes.kids)
                                    ? 'bg-gradient-to-r from-purple-500/20 to-purple-600/20 border-purple-400/40 shadow-lg'
                                    : 'bg-purple-500/5 border-purple-400/20'
                                }`
                              : `cursor-pointer ${
                                  selectedBaseTicket?.ticketId === ticket.id
                                    ? 'bg-gradient-to-r from-purple-500/20 to-purple-600/20 border-purple-400/40 shadow-lg'
                                    : 'bg-purple-500/5 border-purple-400/20 hover:border-purple-400/30 hover:bg-purple-500/10'
                                }`
                          }`}
                          onClick={() => {
                            // Only handle click for non-All 11 Day Pass tickets
                            if (!isAll11DayPass && selectedBaseTicket?.ticketId !== ticket.id) {
                              onBaseTicketSelection(ticket.id);
                            }
                          }}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="relative mt-0.5">
                              {isAll11DayPass ? (
                                // Checkbox for All 11 Day Pass tickets
                                <input
                                  type="checkbox"
                                  id={`base-ticket-${ticket.id}`}
                                  key={`checkbox-${ticket.id}-${all11DayPassCheckboxes.adult}-${all11DayPassCheckboxes.kids}`}
                                  checked={
                                    (isAdultTicket && all11DayPassCheckboxes.adult) ||
                                    (isKidsTicket && all11DayPassCheckboxes.kids)
                                  }
                                  onChange={(e) => {
                                    if (isAdultTicket) {
                                      onAll11DayPassCheckboxChange('adult', e.target.checked);
                                    } else if (isKidsTicket) {
                                      onAll11DayPassCheckboxChange('kids', e.target.checked);
                                    }
                                  }}
                                  className="w-4 h-4 text-purple-600 bg-white border-2 border-purple-400 rounded focus:ring-purple-500 focus:ring-2 cursor-pointer accent-purple-600"
                                />
                              ) : (
                                // Radio button for other tickets
                                <>
                                  <input
                                    type="radio"
                                    id={`base-ticket-${ticket.id}`}
                                    name="baseTicketType"
                                    checked={selectedBaseTicket?.ticketId === ticket.id}
                                    onChange={() => {
                                      // Only select if not already selected (prevent deselection)
                                      if (selectedBaseTicket?.ticketId !== ticket.id) {
                                        onBaseTicketSelection(ticket.id);
                                      }
                                    }}
                                    className="hidden"
                                  />
                                  <div
                                    className={`flex items-center justify-center w-4 h-4 rounded-full border transition-all duration-300 ${
                                      selectedBaseTicket?.ticketId === ticket.id
                                        ? 'bg-gradient-to-r from-purple-500 to-purple-600 border-purple-500 text-white'
                                        : 'border-purple-400/40 hover:border-purple-400/60'
                                    }`}
                                  >
                                    {selectedBaseTicket?.ticketId === ticket.id && (
                                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                    )}
                                  </div>
                                </>
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h3 className="text-base font-medium text-white">{ticket.name}</h3>

                                {/* Counter for All 11 Day Pass tickets - only show when checkbox is checked */}
                                {ticket.name.toLowerCase().includes('all 11 day pass') &&
                                  ((isAdultTicket && all11DayPassCheckboxes.adult) ||
                                    (isKidsTicket && all11DayPassCheckboxes.kids)) && (
                                    <div className="flex items-center gap-1">
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          const isAdult = ticket.name.toLowerCase().includes('adult');
                                          const currentCounter = isAdult
                                            ? all11DayPassAdultCounter
                                            : all11DayPassKidsCounter;
                                          const setCounter = isAdult
                                            ? setAll11DayPassAdultCounter
                                            : setAll11DayPassKidsCounter;

                                          if (currentCounter > 1) {
                                            const newCounter = currentCounter - 1;
                                            setCounter(newCounter);
                                            onAll11DayPassCounterChange(isAdult ? 'adult' : 'kids', newCounter);
                                          }
                                        }}
                                        disabled={
                                          !(
                                            (isAdultTicket && all11DayPassCheckboxes.adult) ||
                                            (isKidsTicket && all11DayPassCheckboxes.kids)
                                          ) ||
                                          (ticket.name.toLowerCase().includes('adult')
                                            ? all11DayPassAdultCounter <= 1
                                            : all11DayPassKidsCounter <= 1)
                                        }
                                        className="flex size-5 items-center justify-center rounded bg-white/20 text-xs font-semibold text-white hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50"
                                      >
                                        -
                                      </button>
                                      <span className="w-6 text-center text-white text-xs font-semibold">
                                        {ticket.name.toLowerCase().includes('adult')
                                          ? all11DayPassAdultCounter
                                          : all11DayPassKidsCounter}
                                      </span>
                                      <button
                                        type="button"
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          const isAdult = ticket.name.toLowerCase().includes('adult');
                                          const currentCounter = isAdult
                                            ? all11DayPassAdultCounter
                                            : all11DayPassKidsCounter;
                                          const setCounter = isAdult
                                            ? setAll11DayPassAdultCounter
                                            : setAll11DayPassKidsCounter;

                                          if (currentCounter < 10) {
                                            const newCounter = currentCounter + 1;
                                            setCounter(newCounter);
                                            onAll11DayPassCounterChange(isAdult ? 'adult' : 'kids', newCounter);
                                          }
                                        }}
                                        disabled={
                                          !(
                                            (isAdultTicket && all11DayPassCheckboxes.adult) ||
                                            (isKidsTicket && all11DayPassCheckboxes.kids)
                                          ) ||
                                          (ticket.name.toLowerCase().includes('adult')
                                            ? all11DayPassAdultCounter >= 10
                                            : all11DayPassKidsCounter >= 10)
                                        }
                                        className="flex size-5 items-center justify-center rounded bg-white/20 text-xs font-semibold text-white hover:bg-white/30 disabled:cursor-not-allowed disabled:opacity-50"
                                      >
                                        +
                                      </button>
                                    </div>
                                  )}

                                {ticket.name.toLowerCase().includes('family') && (
                                  <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full border border-green-500/40">
                                    2 Adults + 2 Kids
                                  </span>
                                )}
                                {(ticket.name.toLowerCase().includes('garba workshop') ||
                                  ticket.name.toLowerCase().includes('workshop')) && (
                                  <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded-full border border-blue-500/40">
                                    1 Adult
                                  </span>
                                )}
                              </div>

                              <p className="text-white/80 text-sm mt-1">Ticket price</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xl font-bold text-white">${ticket.price}</p>
                              <p className="text-white/70 text-sm">per ticket</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>

                {/* Addon Selection */}
                <TicketSelection
                  tickets={addons}
                  selectedTickets={selectedAddons}
                  onTicketChange={onTicketChange}
                  selectedBaseTicket={selectedBaseTicket}
                  onBaseTicketSelection={onBaseTicketSelection}
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Primary Registrant Form and Family Members */}
        <div className="w-full md:w-1/2">
          <div className="flex flex-col space-y-6 h-full">
            {/* Required Fields Notice */}
            <div className="mb-6 p-4 bg-gradient-to-r from-primary/20 to-primaryLight/20 rounded-xl border border-primary/30">
              <div className="text-primary text-sm flex items-center gap-3 font-semibold">
                <div className="w-5 h-5 bg-gradient-to-r from-primary to-primaryLight rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                Fields marked with <span className="text-red-400 font-bold">*</span> are required
              </div>
            </div>

            {/* Date Selection Section - Only show when tickets are selected and not only Garba Workshop */}
            {(selectedBaseTicket || selectedAddons.length > 0) &&
              !(
                selectedBaseTicket?.ticketType === 'garba-workshop' &&
                !selectedAddons.some((addon) => {
                  const addonData = addons.find((a) => a.id === addon.addonId);
                  return (
                    addonData &&
                    (addonData.title.toLowerCase().includes('adult') ||
                      addonData.title.toLowerCase().includes('kids') ||
                      addonData.title.toLowerCase().includes('family'))
                  );
                })
              ) && (
                <div className="mb-8">
                  <DateSelectionSection
                    ticketType={selectedBaseTicket?.ticketType || 'adult-pass'}
                    startDate={primaryRegistrant.startDate}
                    endDate={primaryRegistrant.endDate}
                    onDateChange={onDateChange}
                    hasMainEventTicket={
                      !selectedBaseTicket || // If no base ticket but addons exist, treat as main event
                      selectedBaseTicket?.ticketType !== 'garba-workshop' ||
                      selectedAddons.some((addon) => {
                        const addonData = addons.find((a) => a.id === addon.addonId);
                        return (
                          addonData &&
                          (addonData.title.toLowerCase().includes('adult') ||
                            addonData.title.toLowerCase().includes('kids') ||
                            addonData.title.toLowerCase().includes('family') ||
                            addonData.title.toLowerCase().includes('11-day') ||
                            addonData.title.toLowerCase().includes('all 11 day'))
                        );
                      })
                    }
                    errors={{
                      startDate: validationErrors.primary?.startDate,
                      endDate: validationErrors.primary?.endDate,
                      selectedDates: validationErrors.primary?.selectedDates,
                    }}
                  />
                </div>
              )}

            <form className="space-y-0" onSubmit={onSubmit}>
              {/* Primary Registrant - Only show when kid is selected (not when both adult and kid are selected) */}
              {(() => {
                // Check if adult addons are selected
                const hasAdultAddons = selectedAddons.some((addon) => {
                  const addonData = addons.find((a) => a.id === addon.addonId);
                  return addonData && addonData.title.toLowerCase().includes('adult');
                });

                // Check if kid addons are selected
                const hasKidAddons = selectedAddons.some((addon) => {
                  const addonData = addons.find((a) => a.id === addon.addonId);
                  return (
                    addonData &&
                    (addonData.title.toLowerCase().includes('kids') ||
                      addonData.title.toLowerCase().includes('child') ||
                      addonData.title.toLowerCase().trim() === 'kid')
                  );
                });

                // Show main form when:
                // 1. Any base ticket is selected (main form should always be visible)
                // 2. No base ticket but only kid addons are selected
                // 3. No base ticket and no addons (default case)
                const shouldShowMainForm =
                  !!selectedBaseTicket ||
                  (!selectedBaseTicket && hasKidAddons && !hasAdultAddons) ||
                  (!selectedBaseTicket && !hasKidAddons && !hasAdultAddons);

                return shouldShowMainForm ? (
                  <div className="mb-6">
                    <RegistrantForm
                      data={primaryRegistrant}
                      onChange={onPrimaryChange}
                      isFamily={false}
                      errors={validationErrors}
                      isKidOnly={
                        !!(
                          selectedBaseTicket &&
                          (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
                            selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
                            selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid') &&
                          !hasAdultAddons
                        )
                      }
                    />
                  </div>
                ) : null;
              })()}

              {/* Add Family Member Button - Only show when tickets are selected */}
              {selectedAddons.length > 0 && (
                <div className="mb-0 md:mb-6">
                  <div className="space-y-3">
                    {/* Special button for family pass users */}
                    {selectedAddons.some((addon) => {
                      const addonData = addons.find((a) => a.id === addon.addonId);
                      return addonData && addonData.title.toLowerCase().includes('family');
                    }) &&
                      familyMembers.length !== 3 && (
                        <div className="text-center mb-3">
                          <button
                            type="button"
                            onClick={onEnsureFamilyMembers}
                            className="inline-flex items-center gap-2 backdrop-blur-sm border border-yellow-400/60 text-yellow-400 px-4 py-2 rounded-full font-medium transition-all duration-200 bg-yellow-400/20 hover:bg-yellow-400/30 hover:scale-105"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                              />
                            </svg>
                            Create Family Member Forms
                          </button>
                        </div>
                      )}
                  </div>
                </div>
              )}
            </form>
            {/* Family Members Section */}
            {familyMembers.length > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Members</h2>
                  <div className="bg-white/10 rounded-full px-3 py-1 border border-white/10">
                    <span className="text-white/80 text-sm font-medium">
                      {familyMembers.length} of {getRequiredFamilyMemberCount()} added
                      {selectedAddons.some((addon) => {
                        const addonData = addons.find((a) => a.id === addon.addonId);
                        return addonData && addonData.title.toLowerCase().includes('family');
                      }) && ' (Family Pass)'}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  {familyMembers.map((member, index) => (
                    <div key={member.id}>
                      <RegistrantForm
                        data={member}
                        onChange={onFamilyMemberChange}
                        isFamily={true}
                        familyIndex={index}
                        errors={validationErrors}
                        isFamilyTicket={selectedAddons.some((addon) => {
                          const addonData = addons.find((a) => a.id === addon.addonId);
                          return addonData && addonData.title.toLowerCase().includes('family');
                        })}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              // Show message when family pass is selected but no family members
              selectedAddons.some((addon) => {
                const addonData = addons.find((a) => a.id === addon.addonId);
                return addonData && addonData.title.toLowerCase().includes('family');
              }) && (
                <div className="bg-yellow-500/20 border border-yellow-500/40 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                      />
                    </svg>
                    <div className="flex-1">
                      <h3 className="text-yellow-400 font-medium">Family Pass Selected</h3>
                      <p className="text-yellow-300 text-sm mt-1">
                        You&apos;ve selected a family pass but the family member forms haven&apos;t appeared yet. Click
                        the &ldquo;Create Family Member Forms&rdquo; button above to create them.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onEnsureFamilyMembers}
                      className="bg-yellow-500/20 hover:bg-yellow-500/30 border border-yellow-500/40 text-yellow-400 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Force Create Forms
                    </button>
                  </div>
                </div>
              )
            )}

            {/* Kids Forms Section */}
            {(() => {
              // Check if kid addons are selected
              const hasKidAddons = selectedAddons.some((addon) => {
                const addonData = addons.find((a) => a.id === addon.addonId);
                return (
                  addonData &&
                  (addonData.title.toLowerCase().includes('kids') ||
                    addonData.title.toLowerCase().includes('child') ||
                    addonData.title.toLowerCase().trim() === 'kid')
                );
              });

              // Check if both All 11 Day Pass checkboxes are selected
              const bothAll11DayPassSelected = all11DayPassCheckboxes.adult && all11DayPassCheckboxes.kids;

              // Show kids forms when there are kids forms and:
              // 1. Any base ticket is selected (kids forms can be shown with any base ticket)
              // 2. No base ticket but kid addons are selected
              // 3. Both All 11 Day Pass checkboxes are selected (regardless of quantity)
              const shouldShowKidsForms =
                kidsForms.length > 0 &&
                (!!selectedBaseTicket || (!selectedBaseTicket && hasKidAddons) || bothAll11DayPassSelected);

              return shouldShowKidsForms ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-white">Kids Forms</h2>
                    <div className="bg-white/10 rounded-full px-3 py-1 border border-white/10">
                      <span className="text-white/80 text-sm font-medium">
                        {kidsForms.length} kids form{kidsForms.length !== 1 ? 's' : ''} added
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {kidsForms.map((form, index) => {
                      // Check if this is a family pass
                      const isFamilyPass = !!(
                        selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family')
                      );

                      return (
                        <div key={form.id}>
                          <KidsFormComponent
                            data={form}
                            onChange={onKidsFormChange}
                            kidsIndex={index}
                            errors={validationErrors}
                            isFamilyPass={isFamilyPass}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null;
            })()}

            {/* Submit Button - appears after all forms */}
            <div className="mt-8">
              {/* Garba Attendance Checkboxes */}
              <div className="mb-6">
                <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-4 border border-purple-400/20">
                  <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    Garba Attendance
                  </h3>
                  <div className="space-y-3">
                    {(() => {
                      // Check if dates fall within Garba range
                      const isWithinGarbaRange =
                        isWithinGarbaDateRange?.(primaryRegistrant.startDate, primaryRegistrant.endDate) ?? false;

                      // Check if specific Garba dates are selected
                      const hasKidsDates =
                        hasKidsGarbaDates?.(primaryRegistrant.startDate, primaryRegistrant.endDate) ?? false;
                      const hasYouthDates =
                        hasYouthGarbaDates?.(primaryRegistrant.startDate, primaryRegistrant.endDate) ?? false;

                      // Check if there are people in the right age ranges
                      const hasKids = hasKidsInAgeRange?.() ?? false;
                      const hasYouth = hasYouthInAgeRange?.() ?? false;

                      // Check if any All 11 Day Pass ticket is selected
                      const hasAll11DayPass =
                        selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');

                      // Check if All 11 Day Pass - Adult is selected
                      const hasAll11DayPassAdult =
                        hasAll11DayPass && selectedBaseTicket.ticketName.toLowerCase().includes('adult');

                      // Check if family pass is selected (either as base ticket or addon)
                      const hasFamilyPass =
                        (selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family')) ||
                        selectedAddons.some((addon) => {
                          const addonData = addons.find((a) => a.id === addon.addonId);
                          return addonData && addonData.title.toLowerCase().includes('family');
                        });

                      // Determine if checkboxes should be shown and enabled
                      // Family Pass can attend both Kids and Youth Garba if they have eligible participants and dates fall within Garba range
                      const showKidsGarba =
                        hasAll11DayPass ||
                        (hasFamilyPass && isWithinGarbaRange && hasKidsDates) ||
                        (isWithinGarbaRange && hasKidsDates && hasKids);
                      const showYouthGarba =
                        hasAll11DayPassAdult ||
                        (hasFamilyPass && isWithinGarbaRange && hasYouthDates) ||
                        (isWithinGarbaRange && hasYouthDates && hasYouth);

                      // If no Garba dates are selected and no All 11 Day Pass and no Family Pass, show a message
                      if (!isWithinGarbaRange && !hasAll11DayPass && !hasFamilyPass) {
                        return (
                          <div className="text-center py-4">
                            <p className="text-white/70 text-sm">
                              Garba attendance options will be available when you select dates between September
                              22nd-25th.
                            </p>
                          </div>
                        );
                      }

                      return (
                        <>
                          {/* Kids Garba Checkbox */}
                          {showKidsGarba && (
                            <div className="flex items-center space-x-3 p-3 bg-orange-500/15 rounded-lg border border-orange-400/25">
                              <input
                                type="checkbox"
                                id="kidsGarba"
                                name="kidsGarba"
                                checked={primaryRegistrant.kidsGarba}
                                onChange={(e) => onPrimaryChange('primary', 'kidsGarba', e.target.checked)}
                                className="w-4 h-4 text-orange-600 bg-white border-2 border-orange-300 rounded focus:ring-orange-500 focus:ring-1 cursor-pointer"
                              />
                              <label htmlFor="kidsGarba" className="text-white flex-1 cursor-pointer">
                                <div className="flex items-center gap-2 mb-1">
                                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                                  <strong className="text-sm">Are you attending Kids Garba?</strong>
                                </div>
                                <span className="block text-xs text-white/70 mb-1">
                                  22nd (Mon) & 24th (Wed) • 6:30-7:30pm
                                </span>
                                <span className="block text-xs text-orange-200 font-semibold">
                                  Kids (ages 3-10) are encouraged to attend!
                                </span>
                              </label>
                            </div>
                          )}

                          {/* Youth Garba Checkbox */}
                          {showYouthGarba && (
                            <div className="flex items-center space-x-3 p-3 bg-amber-500/15 rounded-lg border border-amber-400/25">
                              <input
                                type="checkbox"
                                id="youthGarba"
                                name="youthGarba"
                                checked={primaryRegistrant.youthGarba}
                                onChange={(e) => onPrimaryChange('primary', 'youthGarba', e.target.checked)}
                                className="w-4 h-4 text-amber-600 bg-white border-2 border-amber-300 rounded focus:ring-amber-500 focus:ring-1 cursor-pointer"
                              />
                              <label htmlFor="youthGarba" className="text-white flex-1 cursor-pointer">
                                <div className="flex items-center gap-2 mb-1">
                                  <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
                                  <strong className="text-sm">Are you attending Youth Garba?</strong>
                                </div>
                                <span className="block text-xs text-white/70 mb-1">
                                  23rd (Tue) & 25th (Thu) • 6:30-7:30pm
                                </span>
                                <span className="block text-xs text-amber-200 font-semibold">
                                  Youth (ages 11-20) are encouraged to attend!
                                </span>
                              </label>
                            </div>
                          )}

                          {/* Show message if dates are selected but no eligible participants */}
                          {isWithinGarbaRange && !showKidsGarba && !showYouthGarba && (
                            <div className="text-center py-4">
                              <p className="text-white/70 text-sm">
                                No eligible participants found for Garba attendance based on selected dates and ages.
                              </p>
                            </div>
                          )}
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Promocode Section - Hide for family pass and kids pass */}
              {!(() => {
                // Check if family pass is selected
                const hasFamilyPass =
                  selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family');
                const hasFamilyPassAddon = selectedAddons.some((addon) => {
                  const addonData = addons.find((a) => a.id === addon.addonId);
                  return addonData && addonData.title.toLowerCase().includes('family');
                });
                return hasFamilyPass || hasFamilyPassAddon;
              })() && (
                <div className="mb-6">
                  <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl p-4 border border-purple-400/20">
                    <h3 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Promo Code
                    </h3>

                    <div className="space-y-3">
                      <div className="flex flex-col space-y-2">
                        <label htmlFor="primary-promoCode" className="font-semibold text-white">
                          Promo Code (Optional)
                        </label>
                        <input
                          id="primary-promoCode"
                          name="promoCode"
                          value={primaryRegistrant.promoCode || ''}
                          onChange={(e) => onPrimaryChange('primary', 'promoCode', e.target.value)}
                          className="w-full rounded-lg border-2 px-4 py-3 text-black focus:outline-none focus:ring-2 transition-all duration-200 border-gray-300 bg-white focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Enter Promo Code"
                        />
                      </div>

                      {/* Promocode validation status */}
                      {promocodeData && primaryRegistrant.promoCode?.trim() && (
                        <div className="mt-2">
                          {promocodeData.isValid && promocodeData.data && (
                            <div className="flex items-center gap-3">
                              <div className="relative">
                                <input
                                  type="checkbox"
                                  id="primary-applyPromocode"
                                  checked={isPromocodeApplied}
                                  onChange={(e) => {
                                    if (onPromocodeApply) {
                                      onPromocodeApply(e.target.checked);
                                    }
                                  }}
                                  className="hidden"
                                />
                                <div
                                  className={`w-4 h-4 rounded border-2 transition-all duration-200 ${
                                    isPromocodeApplied
                                      ? 'bg-purple-600 border-purple-600'
                                      : 'border-purple-400 hover:border-purple-500'
                                  }`}
                                >
                                  {isPromocodeApplied && (
                                    <svg
                                      className="w-3 h-3 text-white absolute top-0.5 left-0.5"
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
                              <label htmlFor="primary-applyPromocode" className="text-sm text-white cursor-pointer">
                                Apply Promocode (
                                {promocodeData.data.type === 'percentage'
                                  ? `${promocodeData.data.discount}%`
                                  : `$${promocodeData.data.discount}`}{' '}
                                off)
                              </label>
                            </div>
                          )}
                          {promocodeData.error && (
                            <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                  clipRule="evenodd"
                                />
                              </svg>
                              {promocodeData.error}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="text-md mb-4 text-white">
                <p className="mt-2">
                  I acknowledge the
                  <a
                    href="https://www.radhakrishnatemple.net/terms-and-conditions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {' '}
                    Terms & Conditions
                  </a>
                </p>
              </div>

              {/* Submit */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting || !hasSelectedTickets}
                  onClick={(e) => {
                    e.preventDefault();
                    // Call onSubmit with a minimal event object
                    const minimalEvent = {
                      preventDefault: () => {},
                      target: e.target,
                      currentTarget: e.currentTarget,
                      type: 'submit',
                      bubbles: false,
                      cancelable: false,
                      defaultPrevented: false,
                      eventPhase: 0,
                      isTrusted: false,
                      timeStamp: Date.now(),
                      nativeEvent: e.nativeEvent,
                    } as unknown as React.FormEvent<HTMLFormElement>;
                    onSubmit(minimalEvent);
                  }}
                  className={`w-full rounded-full py-4 text-lg font-semibold text-white transition ${
                    isSubmitting || !hasSelectedTickets
                      ? 'bg-gray-500 cursor-not-allowed opacity-70'
                      : 'bg-primary hover:opacity-90'
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Submitting...
                    </div>
                  ) : !hasSelectedTickets ? (
                    'Please select a ticket to continue'
                  ) : (
                    <div className="flex flex-col items-center">
                      <span>Submit Registration</span>
                      {isPromocodeApplied && promocodeData?.isValid && promocodeData.data ? (
                        <div className="text-sm">
                          <span className="line-through text-gray-300">${getTotalPrice()}</span>
                          <span className="ml-2 text-green-400 font-bold">
                            ${getTotalPriceWithDiscount?.() || getTotalPrice()}
                          </span>
                          <span className="ml-1 text-xs text-green-400">
                            (
                            {promocodeData.data.type === 'percentage'
                              ? `${promocodeData.data.discount}%`
                              : `$${promocodeData.data.discount}`}{' '}
                            off)
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm">${getTotalPrice()}</span>
                      )}
                    </div>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegistrationFormView;
