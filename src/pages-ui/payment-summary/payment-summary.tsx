'use client';

import React from 'react';

interface EventTicket {
  id: number;
  name: string;
  minage: number;
  maxage: number;
  price: number;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  countryCode: string;
  selectedEvents: string[];
}

interface UnifiedFormData {
  participantOrGroupName?: string;
  totalNumberOfParticipants?: string;
  ageGroup?: string;
  participationType?: string;
  soloParticipantName?: string;
  soloParticipantAgeGroup?: string;
  participants?: Array<{
    name: string;
    ageGroup: string;
  }>;
  eventParticipants?: {
    [eventId: string]: {
      totalNumberOfParticipants: string;
      participants: Array<{
        name: string;
        ageGroup: string;
      }>;
    };
  };
}

interface PaymentSummaryProps {
  formData: FormData;
  eventTickets: EventTicket[];
  totalFees: number;
  isSubmitting: boolean;
  setShowPaymentSummary: (show: boolean) => void;
  handleProceedToPayment: () => void;
  unifiedFormData?: UnifiedFormData | null;
}

const PaymentSummary: React.FC<PaymentSummaryProps> = ({
  formData,
  eventTickets,
  totalFees,
  isSubmitting,
  setShowPaymentSummary,
  handleProceedToPayment,
  unifiedFormData,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleProceedToPayment();
  };

  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowPaymentSummary(false);
  };

  // Helper function to get participant count for an event
  const getParticipantCount = (eventId: string): number => {
    if (!unifiedFormData) return 1;

    // Check if this is a solo event
    const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
    if (eventTicket && eventTicket.name.toLowerCase().includes('solo')) {
      return 1; // Solo events always have 1 participant
    }

    // Check if this is a group event (flat pricing)
    if (eventTicket && eventTicket.name.toLowerCase().includes('group')) {
      return 1; // Group events have flat pricing, so count as 1
    }

    // For normal events, get participant count from eventParticipants
    const eventParticipantData = unifiedFormData.eventParticipants?.[eventId];
    if (eventParticipantData?.totalNumberOfParticipants) {
      return parseInt(eventParticipantData.totalNumberOfParticipants);
    }

    // Fallback to legacy participants array for single event
    if (formData.selectedEvents.length === 1 && unifiedFormData.participants) {
      return unifiedFormData.participants.length;
    }

    return 1;
  };

  // Helper function to calculate event total
  const calculateEventTotal = (eventTicket: EventTicket, eventId: string): number => {
    const participantCount = getParticipantCount(eventId);

    // If price is $1, treat as free
    if (eventTicket.price === 1) {
      return 0;
    }

    // Check if this is a group event (flat pricing)
    if (eventTicket.name.toLowerCase().includes('group')) {
      return eventTicket.price; // Flat pricing for group events
    }

    // Participant-based pricing for normal events
    return eventTicket.price * participantCount;
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-marcellus font-bold text-white mb-2">Payment Summary</h2>
        <p className="text-primary text-sm">Review your registration details</p>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-2xl shadow-lg border border-warm-gray overflow-hidden">
        {/* Registration Details */}
        <div className="p-6 border-b border-warm-gray">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-satoshi-medium text-heading">Registration Details</h3>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-primary-text">Name</span>
              <p className="font-satoshi-medium text-heading">
                {formData.firstName} {formData.lastName}
              </p>
            </div>
            <div>
              <span className="text-primary-text">Email</span>
              <p className="font-satoshi-medium text-heading">{formData.email}</p>
            </div>
            <div>
              <span className="text-primary-text">Phone</span>
              <p className="font-satoshi-medium text-heading">
                {formData.countryCode}
                {formData.phone}
              </p>
            </div>
            <div>
              <span className="text-primary-text">City</span>
              <p className="font-satoshi-medium text-heading">{formData.city}</p>
            </div>
          </div>
        </div>

        {/* Selected Events */}
        <div className="p-6 border-b border-warm-gray">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <h3 className="text-lg font-satoshi-medium text-heading">Selected Events</h3>
          </div>

          <div className="space-y-3">
            {formData.selectedEvents.map((eventId) => {
              const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
              if (eventTicket) {
                const participantCount = getParticipantCount(eventId);
                const eventTotal = calculateEventTotal(eventTicket, eventId);
                const isGroupEvent = eventTicket.name.toLowerCase().includes('group');
                const isSoloEvent = eventTicket.name.toLowerCase().includes('solo');

                return (
                  <div key={eventId} className="flex items-center justify-between p-3 bg-light-green rounded-xl">
                    <div className="flex-1">
                      <p className="font-satoshi-medium text-heading">{eventTicket.name}</p>
                      <div className="flex items-center gap-4 text-xs text-primary-text">
                        <span>
                          Ages {eventTicket.minage}-{eventTicket.maxage}
                        </span>
                        {eventTicket.price === 1 ? (
                          <span className="text-green-600 font-medium">Free</span>
                        ) : (
                          <span>
                            {isGroupEvent
                              ? 'Group Event (Flat Rate)'
                              : isSoloEvent
                                ? 'Solo Performance'
                                : `${participantCount} participant${participantCount > 1 ? 's' : ''} × $${eventTicket.price.toFixed(2)}`}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      {eventTicket.price === 1 ? (
                        <span className="font-satoshi-bold text-green-600">Free</span>
                      ) : (
                        <span className="font-satoshi-bold text-primary">${eventTotal.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </div>

        {/* Total */}
        <div className="p-6 bg-light-green/30">
          <div className="flex items-center justify-between">
            <span className="text-lg font-satoshi-bold text-heading">Total Amount</span>
            <span className="text-2xl font-satoshi-bold text-primary">${totalFees.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Form with Action Buttons */}
      <form onSubmit={handleSubmit} className="mt-6">
        <div className="flex gap-4">
          <button
            type="button"
            onClick={handleBack}
            className="flex-1 px-6 py-3 border-2 border-primary text-primary font-satoshi-medium rounded-xl hover:text-white hover:bg-primaryDark transition-colors bg-white"
          >
            ← Back
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`flex-1 px-6 py-3 rounded-xl font-satoshi-medium transition-all duration-300 ${
              isSubmitting
                ? 'bg-disabled text-primary-text cursor-not-allowed'
                : 'bg-primary text-white hover:bg-primaryDark shadow-lg hover:shadow-xl'
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Processing...</span>
              </div>
            ) : (
              `Pay $${totalFees.toFixed(2)}`
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PaymentSummary;
