import React from 'react';

import {
  EventTicket,
  EventAddon,
  SelectedBaseTicket,
  SelectedAddon,
  FamilyMember,
  PrimaryRegistrant,
  ValidationErrors,
} from '../types';

import RegistrantForm from './RegistrantForm';
import TicketSelection from './TicketSelection';
import DateSelectionSection from './DateSelectionSection';

interface RegistrationFormViewProps {
  isLoadingTickets: boolean;
  ticketError: string;
  baseTickets: EventTicket[];
  addons: EventAddon[];
  selectedBaseTicket: SelectedBaseTicket | null;
  selectedAddons: SelectedAddon[];
  primaryRegistrant: PrimaryRegistrant;
  familyMembers: FamilyMember[];
  validationErrors: ValidationErrors;
  isSubmitting: boolean;
  onBaseTicketSelection: (ticketId: number) => void;
  onTicketChange: (ticketId: number, quantity: number) => void;
  onPrimaryChange: (id: string, field: string, value: string | boolean) => void;
  onDateChange: (field: string, value: string | string[]) => void;
  onFamilyMemberChange: (id: string, field: string, value: string | boolean) => void;
  onAddFamilyMember: () => void;
  onRemoveFamilyMember: (id: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  getTotalPrice: () => number;
  getRequiredFamilyMemberCount: () => number;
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
  validationErrors,
  isSubmitting,
  onBaseTicketSelection,
  onTicketChange,
  onPrimaryChange,
  onDateChange,
  onFamilyMemberChange,
  onAddFamilyMember,
  onRemoveFamilyMember,
  onSubmit,
  getTotalPrice,
  getRequiredFamilyMemberCount,
}) => {
  return (
    <>
      <div className="flex w-full flex-col md:gap-20 md:flex-row md:items-stretch">
        {/* Left Column - Primary Registrant Form */}
        <div className="w-full md:w-1/2 flex flex-col">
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
              <div className="space-y-4">
                {/* Ticket Selection */}
                <div className="bg-white/5 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-white mb-3">Select Tickets</h3>
                  <div className="space-y-3">
                    {baseTickets
                      .sort((a, b) => a.id - b.id)
                      .map((ticket) => (
                        <div
                          key={ticket.id}
                          className={`relative transition-all duration-300 p-3 rounded-lg border cursor-pointer ${
                            selectedBaseTicket?.ticketId === ticket.id
                              ? 'bg-white/10 border-primary/30'
                              : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/8'
                          }`}
                          onClick={() => onBaseTicketSelection(ticket.id)}
                        >
                          <div className="flex items-center space-x-3">
                            <div className="relative mt-0.5">
                              <input
                                type="radio"
                                id={`base-ticket-${ticket.id}`}
                                name="baseTicketType"
                                checked={selectedBaseTicket?.ticketId === ticket.id}
                                onChange={() => onBaseTicketSelection(ticket.id)}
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
                                <h3 className="text-base font-medium text-white">{ticket.name}</h3>
                              </div>
                              <p className="text-white/80 text-sm mt-1">Ticket price</p>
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

                {/* Addon Selection */}
                <div className="bg-white/5 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-white mb-3">Add More</h3>
                  <TicketSelection
                    tickets={addons}
                    selectedTickets={selectedAddons}
                    onTicketChange={onTicketChange}
                    selectedBaseTicket={selectedBaseTicket}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Required Fields Notice */}
          <div className="mb-4 p-2 bg-blue-500/10 border border-blue-500/20 rounded">
            <p className="text-blue-300 text-sm flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              Fields marked with <span className="text-red-400 font-semibold">*</span> are required
            </p>
          </div>

          <form className="space-y-0" onSubmit={onSubmit}>
            {/* Primary Registrant */}
            <div className="mb-6">
              <RegistrantForm
                data={primaryRegistrant}
                onChange={onPrimaryChange}
                isFamily={false}
                errors={validationErrors}
              />
            </div>

            {/* Add Family Member Button - Only show when tickets are selected */}
            {selectedAddons.length > 0 && (
              <div className="mb-0 md:mb-6">
                <div className="space-y-3">
                  <div className="text-center">
                    <p className="text-white/80 text-sm">
                      Additional Members: {familyMembers.length} / {getRequiredFamilyMemberCount()}
                      {selectedAddons.some((addon) => {
                        const addonData = addons.find((a) => a.id === addon.addonId);
                        return addonData && addonData.title.toLowerCase().includes('family');
                      }) && ' (Family Pass - 4 people total)'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onAddFamilyMember}
                    disabled={familyMembers.length >= getRequiredFamilyMemberCount()}
                    className={`inline-flex items-center gap-2 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                      familyMembers.length >= getRequiredFamilyMemberCount()
                        ? 'bg-gray-500/50 cursor-not-allowed opacity-50'
                        : 'bg-gradient-to-r from-white/20 to-white/10 hover:from-white/30 hover:to-white/20 hover:scale-105 hover:shadow-lg'
                    }`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                    {familyMembers.length >= getRequiredFamilyMemberCount()
                      ? 'Maximum Members Added'
                      : 'Add Your Family Member'}
                  </button>
                </div>
              </div>
            )}

            {/* Desktop-only: Join WhatsApp, Terms, and Submit */}
            <div className="hidden md:block">
              {/* Join WhatsApp */}
              <div className="mt-4 flex items-center">
                <input
                  type="checkbox"
                  id="joinWhatsApp-desktop"
                  name="joinWhatsApp"
                  checked={primaryRegistrant.joinWhatsApp}
                  onChange={(e) => onPrimaryChange('primary', 'joinWhatsApp', e.target.checked)}
                  className="mr-2"
                />
                <label htmlFor="joinWhatsApp-desktop" className="text-sm text-white">
                  <strong>Join RKT WhatsApp Inspirations</strong>
                </label>
              </div>

              <div className="text-md mb-4 text-white">
                <p>Please uncheck if you are already a part of RKT Inspiration WhatsApp</p>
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
                  disabled={isSubmitting}
                  className={`w-full rounded-full py-4 text-lg font-semibold text-white transition ${
                    isSubmitting ? 'bg-gray-500 cursor-not-allowed opacity-70' : 'bg-primary hover:opacity-90'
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
                  ) : (
                    `Submit Registration${familyMembers.length > 0 ? `s (${1 + familyMembers.length} total)` : ''}${selectedAddons.length > 0 ? ` - $${getTotalPrice()}` : ''}`
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* Right Column - Date Selection, Image, and Family Members */}
        <div className="w-full md:w-1/2">
          <div className="flex flex-col space-y-6 h-full">
            {/* Date Selection Section - Only show when tickets are selected */}
            {selectedBaseTicket && (
              <div className="bg-white/5 rounded-lg p-4">
                <DateSelectionSection
                  ticketType={selectedBaseTicket.ticketType}
                  startDate={primaryRegistrant.startDate}
                  endDate={primaryRegistrant.endDate}
                  selectedDates={primaryRegistrant.selectedDates}
                  onDateChange={onDateChange}
                  hasGarbaWorkshop={
                    selectedAddons.some((addon) => {
                      const addonData = addons.find((a) => a.id === addon.addonId);
                      return (
                        addonData &&
                        addonData.title.toLowerCase().includes('garba') &&
                        addonData.title.toLowerCase().includes('workshop')
                      );
                    }) || selectedBaseTicket.ticketType === 'garba-workshop'
                  }
                  hasMainEventTicket={
                    selectedBaseTicket.ticketType !== 'garba-workshop' ||
                    selectedAddons.some((addon) => {
                      const addonData = addons.find((a) => a.id === addon.addonId);
                      return (
                        addonData &&
                        (addonData.title.toLowerCase().includes('adult') ||
                          addonData.title.toLowerCase().includes('kids') ||
                          addonData.title.toLowerCase().includes('family') ||
                          addonData.title.toLowerCase().includes('10-day') ||
                          addonData.title.toLowerCase().includes('all 10 day'))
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

            {/* Image - Only show when no family members and on desktop */}
            {familyMembers.length === 0 && (
              <div className="hidden md:flex items-center justify-center h-full">
                <img
                  src={`${process.env.NEXT_PUBLIC_IMAGE_URL || ''}/images/SwamijiDancing.JPG`}
                  alt="Swamiji Dancing"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            )}

            {/* Family Members Section */}
            {familyMembers.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Family Members</h2>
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
                        onRemove={onRemoveFamilyMember}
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
            )}
          </div>
        </div>
      </div>

      {/* Mobile-only: Join WhatsApp, Terms, and Submit - appears after all forms */}
      <div className="block md:hidden mt-8">
        {/* Join WhatsApp */}
        <div className="flex items-center">
          <input
            type="checkbox"
            id="joinWhatsApp-mobile"
            name="joinWhatsApp"
            checked={primaryRegistrant.joinWhatsApp}
            onChange={(e) => onPrimaryChange('primary', 'joinWhatsApp', e.target.checked)}
            className="mr-2"
          />
          <label htmlFor="joinWhatsApp-mobile" className="text-sm text-white">
            <strong>Join RKT WhatsApp Inspirations</strong>
          </label>
        </div>

        <div className="text-md mb-4 text-white">
          <p>Please uncheck if you are already a part of RKT Inspiration WhatsApp</p>
          <p className="mt-2">
            I acknowledge the
            <a
              href="https://www.radhakrishnatemple.net/terms-and-conditions"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primaryDark hover:underline"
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
            disabled={isSubmitting}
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
              isSubmitting ? 'bg-gray-500 cursor-not-allowed opacity-70' : 'bg-primary hover:opacity-90'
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
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Submitting...
              </div>
            ) : (
              `Submit Registration${familyMembers.length > 0 ? `s (${1 + familyMembers.length} total)` : ''}${selectedAddons.length > 0 ? ` - $${getTotalPrice()}` : ''}`
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default RegistrationFormView;
