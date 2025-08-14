'use client';

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

import { CheckoutForm } from '../payment-summary/checkout-form';
import PaymentSummary from '../payment-summary/payment-summary';

import EventForm from './EventForm';
import { termsAndConditions } from './terms-and-conditions';

interface RegistrationFormProps {
  uuid?: string;
}

// Create a singleton Stripe instance
let stripePromise: Promise<import('@stripe/stripe-js').Stripe | null> | null = null;

const getStripe = () => {
  if (!stripePromise) {
    const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISH_KEY;
    if (!publishableKey) {
      console.error('Stripe publishable key is missing');
      return null;
    }
    stripePromise = loadStripe(publishableKey);
  }
  return stripePromise;
};

// API Response Types
interface EventTicket {
  id: number;
  name: string;
  minage: number;
  maxage: number;
  price: number;
}

interface UnifiedFormData {
  participantOrGroupName?: string;
  totalNumberOfParticipants?: string;
  ageGroup?: string;
  participationType?: string;
  soloParticipantName?: string;
  soloParticipantAgeGroup?: string;
  workshopTimeSlot?: string;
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

// Constants
const COUNTRY_CODES = [
  { code: '+1', label: 'United States' },
  { code: '+91', label: 'India' },
  { code: '+44', label: 'United Kingdom' },
  { code: '+61', label: 'Australia' },
  { code: '+81', label: 'Japan' },
];

// Input field component - moved outside to prevent recreation on every render
const InputField = ({
  id,
  name,
  label,
  type = 'text',
  placeholder,
  required = true,
  tabIndex,
  value,
  onChange,
  error,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  placeholder: string;
  required?: boolean;
  tabIndex?: number;
  value: string | undefined;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  error?: string;
}) => (
  <div className="group">
    <label htmlFor={id} className="block text-xs font-semibold text-black mb-2 uppercase tracking-wide">
      {label} {required && '*'}
    </label>
    <input
      id={id}
      name={name}
      type={type}
      value={value || ''}
      onChange={onChange}
      className={`w-full rounded-2xl border bg-white/10 px-4 py-3.5 text-sm font-medium text-black placeholder:text-black/50 transition-all duration-300 focus:border-primaryDark/40 focus:outline-none focus:ring-2 focus:ring-white/30 ${
        error ? 'border-red-400/60 focus:ring-red-400/20' : 'border-primaryDark/20 hover:border-white/30'
      }`}
      placeholder={placeholder}
      required={required}
      tabIndex={tabIndex}
    />
    {error && (
      <p className="mt-2 flex items-center text-xs font-medium text-red-300">
        <svg className="mr-1.5 size-3" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
        {error}
      </p>
    )}
  </div>
);

// Modal component for Terms and Conditions
const TermsModal = ({
  showTermsModal,
  setShowTermsModal,
}: {
  showTermsModal: boolean;
  setShowTermsModal: (show: boolean) => void;
}) => {
  if (!showTermsModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-lg bg-white p-6 shadow-xl">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between border-b border-gray-200 pb-4">
          <h2 className="text-2xl font-bold text-gray-800">{termsAndConditions.title}</h2>
          <button
            onClick={() => setShowTermsModal(false)}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div
          className="text-gray-800 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: termsAndConditions.content }}
        />

        {/* Footer */}
        <div className="mt-6 flex justify-end border-t border-gray-200 pt-4">
          <button
            onClick={() => setShowTermsModal(false)}
            className="rounded-lg bg-primaryDark px-6 py-2 text-white hover:bg-opacity-90"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const RegistrationForm: React.FC<RegistrationFormProps> = ({ uuid = 'e26b8a1e-1cf5-4694-b0d1-409b45ced656' }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    countryCode: '+1',
    joinWhatsApp: true,
    selectedEvents: [] as string[],
  });

  const [unifiedFormData, setUnifiedFormData] = useState<UnifiedFormData | null>(null);
  const [eventTickets, setEventTickets] = useState<EventTicket[]>([]);
  const [loading, setLoading] = useState(true);

  const [feedback, setFeedback] = useState('');
  const [showWhatsAppLink, setShowWhatsAppLink] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showPaymentSummary, setShowPaymentSummary] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  // Fetch event tickets from API - Enhanced error handling
  useEffect(() => {
    const fetchEventTickets = async () => {
      try {
        setLoading(true);
        setFeedback('');

        const response = await fetch(`https://api.jkyog.org/api/event-ticket/get-event-tickets/${uuid}?currency=usd`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data: EventTicket[] = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('Invalid data format received from server');
        }

        // Sort event tickets by ID in ascending order
        const sortedData = data.sort((a, b) => a.id - b.id);
        setEventTickets(sortedData);

        if (sortedData.length === 0) {
          setFeedback('No events are currently available for registration.');
        }
      } catch (error) {
        console.error('Error fetching event tickets:', error);
        setFeedback('Unable to load events. Please refresh the page or try again later.');
      } finally {
        setLoading(false);
      }
    };

    void fetchEventTickets();
  }, [uuid]);

  // Helper functions - moved before useMemo to avoid initialization errors
  const isDahiHandiEvent = (eventName: string): boolean => {
    const name = eventName.toLowerCase();
    return name.includes('dahi handi') || name.includes('dahi handi');
  };

  // Kids Games detection
  const isKidsGamesEvent = (eventName: string): boolean => {
    const name = eventName.toLowerCase();
    return (
      name.includes('kids games') ||
      name.includes('kids game') ||
      name.includes('children games') ||
      name.includes('children game')
    );
  };

  // Memoized computed values
  const showUnifiedForm = useMemo(() => {
    // Only show form if there are selected events AND at least one needs a form
    if (formData.selectedEvents.length === 0) return false;

    // Check if any selected event needs a form (paid events OR specific free events that need participant info)
    const hasEventsNeedingForm = formData.selectedEvents.some((eventId) => {
      const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
      if (!eventTicket) return false;

      // Show form for paid events (price > 1)
      if (eventTicket.price > 1) return true;

      // Show form for specific free events that need participant information
      if (eventTicket.price <= 1) {
        const eventName = eventTicket.name.toLowerCase();

        // Events that need participant forms:
        // - Workshop events
        // - Open stage performances
        // - Solo performances
        // - Group performances
        // - Dahi Handi events (optional)
        // - Kids Games events (optional)
        if (
          eventName.includes('workshop') ||
          eventName.includes('open stage') ||
          eventName.includes('solo') ||
          eventName.includes('group') ||
          eventName.includes('ensemble') ||
          eventName.includes('team') ||
          isDahiHandiEvent(eventTicket.name) ||
          isKidsGamesEvent(eventTicket.name)
        ) {
          return true;
        }

        // Events that DON'T need forms (simple registrations):
        // - Online interaction
        // - General attendance events
        if (eventName.includes('online interaction') || eventName.includes('attendance')) {
          return false;
        }
      }

      return false;
    });

    return hasEventsNeedingForm;
  }, [formData.selectedEvents, eventTickets]);

  const participationEvents = useMemo(() => {
    // Show events that have a price > 0 OR are free events, but exclude "in-person" tickets and fancy dress (walk-in only)
    const events = eventTickets.filter((ticket) => {
      const isInPerson = ticket.name.toLowerCase().includes('in-person');
      const isFancyDress = ticket.name.toLowerCase().includes('fancy dress');
      const isPaidEvent = ticket.price > 0;
      const isFreeEvent = ticket.price <= 1;

      return !isInPerson && !isFancyDress && (isPaidEvent || isFreeEvent);
    });

    return events;
  }, [eventTickets]);

  // Validation functions - Enhanced to match event registration system
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    // Remove all non-digit characters and check if it's 10 digits
    const cleanPhone = phone.replace(/\D/g, '');
    return cleanPhone.length === 10;
  };

  const validateName = (name: string): boolean => {
    // Check if name contains only letters, spaces, and common name characters
    const nameRegex = /^[a-zA-Z\s\-'.]+$/;
    return nameRegex.test(name) && name.trim().length >= 2;
  };

  // Event type detection
  const getEventType = (eventName: string): 'normal' | 'group' | 'solo' => {
    const name = eventName.toLowerCase();

    if (name.includes('solo')) {
      return 'solo';
    }

    if (name.includes('group') || name.includes('ensemble') || name.includes('team')) {
      return 'group';
    }

    return 'normal';
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    // Main form validation - Enhanced to match event registration system
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (!validateName(formData.firstName)) {
      newErrors.firstName = 'First name should not contain numbers or special characters';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (!validateName(formData.lastName)) {
      newErrors.lastName =
        'Last name should not contain numbers or special characters. Single letters are not accepted.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number (digits only)';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    } else if (formData.city.trim().length < 2) {
      newErrors.city = 'City must be at least 2 characters';
    }

    // EventForm validation - Check required fields for selected events
    // Only validate if there are events that actually need form data
    const hasEventsNeedingValidation = formData.selectedEvents.some((eventId) => {
      const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
      if (!eventTicket) return false;

      const eventName = eventTicket.name.toLowerCase();

      const needsValidation =
        eventTicket.price > 1 ||
        eventName.includes('workshop') ||
        eventName.includes('open stage') ||
        eventName.includes('solo') ||
        eventName.includes('group') ||
        eventName.includes('ensemble') ||
        eventName.includes('team');

      return needsValidation;
    });

    // Check if we have events that need validation but no form data
    const hasOnlyOptionalEvents = formData.selectedEvents.every((eventId) => {
      const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
      if (!eventTicket) return false;
      return isDahiHandiEvent(eventTicket.name) || isKidsGamesEvent(eventTicket.name);
    });

    // If we have only optional events and no form data, skip validation
    if (hasOnlyOptionalEvents && !unifiedFormData) {
      // No validation needed for optional events without form data
    } else if (formData.selectedEvents.length > 0 && showUnifiedForm && unifiedFormData && hasEventsNeedingValidation) {
      formData.selectedEvents.forEach((eventId) => {
        const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
        if (!eventTicket) return;

        const eventType = getEventType(eventTicket.name);
        const eventParticipantData = unifiedFormData.eventParticipants?.[eventId];
        const isWorkshopEvent = eventTicket.name.toLowerCase().includes('workshop');

        // Skip validation for events that don't actually need form data
        const eventName = eventTicket.name.toLowerCase();
        const isSimpleFreeEvent =
          eventTicket.price <= 1 &&
          (eventName.includes('online interaction') ||
            eventName.includes('attendance') ||
            isDahiHandiEvent(eventTicket.name) ||
            isKidsGamesEvent(eventTicket.name));

        if (isSimpleFreeEvent) return;

        // Solo event validation
        if (eventType === 'solo') {
          if (!unifiedFormData.soloParticipantName?.trim()) {
            newErrors.Event_soloParticipantName = 'Solo performer name is required';
          }
          if (!unifiedFormData.soloParticipantAgeGroup?.trim()) {
            newErrors.Event_soloParticipantAgeGroup = 'Solo performer age group is required';
          }
        }

        // Group event validation
        if (eventType === 'group') {
          if (!eventParticipantData?.totalNumberOfParticipants) {
            newErrors[`Event_${eventId}_totalNumberOfParticipants`] = 'Number of group members is required';
          } else {
            const participantCount = parseInt(eventParticipantData.totalNumberOfParticipants);
            if (participantCount >= 2 && eventParticipantData.participants) {
              eventParticipantData.participants.forEach((participant, index) => {
                if (!participant.name?.trim()) {
                  newErrors[`Event_${eventId}_participant_${index}_name`] = `Member ${index + 1} name is required`;
                }
                if (!participant.ageGroup?.trim()) {
                  newErrors[`Event_${eventId}_participant_${index}_ageGroup`] =
                    `Member ${index + 1} age group is required`;
                }
              });
            }
          }
        }

        // Normal event validation (excluding workshop events)
        if (eventType === 'normal' && !isWorkshopEvent) {
          // Check if this event needs participant information
          const eventName = eventTicket.name.toLowerCase();
          const needsParticipantInfo =
            eventName.includes('open stage') ||
            eventName.includes('solo') ||
            eventName.includes('group') ||
            eventName.includes('ensemble') ||
            eventName.includes('team');

          const isSimpleEvent = eventName.includes('online interaction') || eventName.includes('attendance');

          // For paid events, require participant information
          if (eventTicket.price > 1) {
            if (!eventParticipantData?.totalNumberOfParticipants) {
              newErrors[`Event_${eventId}_totalNumberOfParticipants`] = 'Number of participants is required';
            } else {
              const participantCount = parseInt(eventParticipantData.totalNumberOfParticipants);
              if (participantCount >= 1 && eventParticipantData.participants) {
                eventParticipantData.participants.forEach((participant, index) => {
                  if (!participant.name?.trim()) {
                    newErrors[`Event_${eventId}_participant_${index}_name`] =
                      `Participant ${index + 1} name is required`;
                  }
                  if (!participant.ageGroup?.trim()) {
                    newErrors[`Event_${eventId}_participant_${index}_ageGroup`] =
                      `Participant ${index + 1} age group is required`;
                  }
                });
              }
            }
          }
          // For free events that need participant information
          else if (eventTicket.price <= 1 && needsParticipantInfo) {
            if (eventParticipantData?.totalNumberOfParticipants && eventParticipantData.participants) {
              const participantCount = parseInt(eventParticipantData.totalNumberOfParticipants);
              if (participantCount >= 1) {
                eventParticipantData.participants.forEach((participant, index) => {
                  if (!participant.name?.trim()) {
                    newErrors[`Event_${eventId}_participant_${index}_name`] =
                      `Participant ${index + 1} name is required`;
                  }
                  if (!participant.ageGroup?.trim()) {
                    newErrors[`Event_${eventId}_participant_${index}_ageGroup`] =
                      `Participant ${index + 1} age group is required`;
                  }
                });
              }
            }
          }
          // For Dahi Handi and Kids Games events - optional participant information
          else if (
            eventTicket.price <= 1 &&
            (isDahiHandiEvent(eventTicket.name) || isKidsGamesEvent(eventTicket.name))
          ) {
            // Optional participant information - no validation required
            // But if participants are provided, validate them
            if (eventParticipantData?.totalNumberOfParticipants && eventParticipantData.participants) {
              const participantCount = parseInt(eventParticipantData.totalNumberOfParticipants);
              if (participantCount >= 1) {
                eventParticipantData.participants.forEach((participant, index) => {
                  if (!participant.name?.trim()) {
                    newErrors[`Event_${eventId}_participant_${index}_name`] =
                      `Participant ${index + 1} name is required`;
                  }
                  if (!participant.ageGroup?.trim()) {
                    newErrors[`Event_${eventId}_participant_${index}_ageGroup`] =
                      `Participant ${index + 1} age group is required`;
                  }
                });
              }
            }
          }
          // For simple free events (like online interaction), no validation needed
          else if (eventTicket.price <= 1 && isSimpleEvent) {
            // No participant validation required for simple events
          }
        }

        // Workshop event validation - more lenient
        if (isWorkshopEvent) {
          // Validate workshop time slot
          if (!unifiedFormData.workshopTimeSlot?.trim()) {
            newErrors.Event_workshopTimeSlot = 'Time slot is required for workshop events';
          }

          // For workshop events, only validate if participants are provided
          if (eventParticipantData?.totalNumberOfParticipants && eventParticipantData.participants) {
            const participantCount = parseInt(eventParticipantData.totalNumberOfParticipants);
            if (participantCount >= 1) {
              eventParticipantData.participants.forEach((participant, index) => {
                if (!participant.name?.trim()) {
                  newErrors[`Event_${eventId}_participant_${index}_name`] = `Participant ${index + 1} name is required`;
                }
                if (!participant.ageGroup?.trim()) {
                  newErrors[`Event_${eventId}_participant_${index}_ageGroup`] =
                    `Participant ${index + 1} age group is required`;
                }
              });
            }
          }
        }
      });
    }

    setErrors(newErrors);
    const isValid = Object.keys(newErrors).length === 0;
    return isValid;
  };

  // Calculate total fees
  const calculateTotalFees = (): number => {
    let total = 0;

    // Calculate fees for selected events based on API data
    formData.selectedEvents.forEach((eventId) => {
      const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
      if (eventTicket) {
        // If price is $1, treat as free (add $0)
        if (eventTicket.price === 1) {
          total += 0;
        } else {
          // Check if this is a group event (flat pricing)
          const isGroupEvent = eventTicket.name.toLowerCase().includes('group');

          if (isGroupEvent) {
            // Flat pricing for group events - charge once regardless of participants
            total += eventTicket.price;
          } else {
            // Participant-based pricing for non-group events
            // Use individual participant count for this specific event
            const eventParticipantData = unifiedFormData?.eventParticipants?.[eventId];
            const participantCount = eventParticipantData?.totalNumberOfParticipants
              ? parseInt(eventParticipantData.totalNumberOfParticipants)
              : 1;

            // Charge per participant for events like Fancy Dress
            total += eventTicket.price * participantCount;
          }
        }
      }
    });

    // For open stage events, use the specific participation type price
    if (unifiedFormData?.participationType) {
      const participationType = unifiedFormData.participationType;
      const openStageTicket = eventTickets.find(
        (ticket) =>
          ticket.name.toLowerCase().includes('open stage') &&
          ticket.name.toLowerCase().includes(participationType.replace('-', ' ')),
      );
      if (openStageTicket) {
        // Remove the base open stage price and add the specific participation type price
        const baseOpenStageTicket = eventTickets.find(
          (ticket) =>
            ticket.name.toLowerCase().includes('open stage') &&
            !ticket.name.toLowerCase().includes('group') &&
            !ticket.name.toLowerCase().includes('solo'),
        );
        if (baseOpenStageTicket) {
          total = total - baseOpenStageTicket.price + openStageTicket.price;
        }
      }
    }

    return total;
  };

  const totalFees = useMemo(
    () => calculateTotalFees(),
    [formData.selectedEvents, unifiedFormData?.participationType, unifiedFormData?.eventParticipants],
  );

  // Event handlers
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const finalValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData((prev) => ({ ...prev, [name]: finalValue }));
  }, []);

  const handleEventSelection = (eventId: string, checked: boolean) => {
    setFormData((prev) => {
      // If trying to select an event
      if (checked) {
        // Check if the event being selected is a paid event
        const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
        const isPaidEvent = eventTicket && eventTicket.price > 1;

        // If this is a paid event, clear all other events and select only this one
        if (isPaidEvent) {
          return {
            ...prev,
            selectedEvents: [eventId],
          };
        }

        // If this is a free event, check if there's already a paid event selected
        const hasPaidEventSelected = prev.selectedEvents.some((selectedId) => {
          const selectedTicket = eventTickets.find((ticket) => ticket.id.toString() === selectedId);
          return selectedTicket && selectedTicket.price > 1;
        });

        // If there's already a paid event selected, don't allow selecting additional events
        if (hasPaidEventSelected) {
          return prev; // Don't change anything
        }

        // Otherwise, add the event normally
        return {
          ...prev,
          selectedEvents: [...prev.selectedEvents, eventId],
        };
      } else {
        // If unchecking an event, just remove it
        return {
          ...prev,
          selectedEvents: prev.selectedEvents.filter((id) => id !== eventId),
        };
      }
    });
  };

  const handleUnifiedFormDataChange = (data: UnifiedFormData) => {
    setUnifiedFormData(data);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      setFeedback('Please fix the errors below before submitting.');
      return;
    }

    // Check if total fees are > $1, if so show payment summary
    // $1 tickets are treated as free and don't go to checkout
    if (totalFees > 1) {
      setShowPaymentSummary(true);
      return;
    }

    // For free registrations, proceed with direct submission
    await submitRegistration();
  };

  // Helper function to build participant details comment
  const buildParticipantDetailsComment = () => {
    if (formData.selectedEvents.length === 0) return '';

    const participationEventDetails = formData.selectedEvents
      .map((eventId: string) => {
        const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
        if (!eventTicket) return null;

        const eventName = eventTicket.name.toLowerCase();
        const isWorkshopEvent = eventName.includes('workshop');
        const isFreeEvent = eventTicket.price <= 1;

        // For paid events, include all details
        if (!isFreeEvent) {
          let eventInfo = `Event: ${eventTicket.name} | Price: $${eventTicket.price}`;

          // Add unified form data if available
          if (unifiedFormData) {
            // Add participant/group name if available
            if (unifiedFormData.participantOrGroupName) {
              eventInfo += ` | Participant/Group: ${unifiedFormData.participantOrGroupName}`;
            }

            // Add total number of participants if available
            if (unifiedFormData.totalNumberOfParticipants) {
              eventInfo += ` | Number of Participants: ${unifiedFormData.totalNumberOfParticipants}`;
            }

            // Add age group if available
            if (unifiedFormData.ageGroup) {
              eventInfo += ` | Age Group: ${unifiedFormData.ageGroup}`;
            }

            // Add individual participant details for this specific event
            if (
              formData.selectedEvents.length === 1 &&
              unifiedFormData.participants &&
              unifiedFormData.participants.length > 0
            ) {
              // Single event - use legacy participants array
              const participantDetails = unifiedFormData.participants
                .filter((participant) => participant.name?.trim() && participant.ageGroup)
                .map((participant) => {
                  return `${participant.name} - Age: ${participant.ageGroup}`;
                })
                .join(', ');

              if (participantDetails) {
                eventInfo += ` | Participants: ${participantDetails}`;
              }
            } else if (formData.selectedEvents.length > 1 && unifiedFormData.eventParticipants) {
              // Multiple events - use individual event participants
              const eventParticipantData = unifiedFormData.eventParticipants[eventId];
              if (
                eventParticipantData &&
                eventParticipantData.participants &&
                eventParticipantData.participants.length > 0
              ) {
                const participantDetails = eventParticipantData.participants
                  .filter((participant) => participant.name?.trim() && participant.ageGroup)
                  .map((participant) => {
                    return `${participant.name} - Age: ${participant.ageGroup}`;
                  })
                  .join(', ');

                if (participantDetails) {
                  eventInfo += ` | Participants: ${participantDetails}`;
                }
              }
            }

            // Add solo participant information if this is a solo event
            const isSoloEvent =
              eventTicket &&
              (eventTicket.name.toLowerCase().includes('solo singing') ||
                eventTicket.name.toLowerCase().includes('solo dance'));

            if (isSoloEvent && unifiedFormData.soloParticipantName && unifiedFormData.soloParticipantAgeGroup) {
              eventInfo += ` | Solo Performer: ${unifiedFormData.soloParticipantName} (${unifiedFormData.soloParticipantAgeGroup})`;
            }
          }

          return eventInfo;
        }

        // For free events - different logic based on event type
        if (isFreeEvent) {
          // For workshops - include number of participants, time slot, name, age
          if (isWorkshopEvent) {
            let eventInfo = `Event: ${eventTicket.name}`;

            if (unifiedFormData) {
              // Add number of participants
              if (unifiedFormData.totalNumberOfParticipants) {
                eventInfo += ` | Number of Participants: ${unifiedFormData.totalNumberOfParticipants}`;
              }

              // Add workshop time slot
              if (unifiedFormData.workshopTimeSlot) {
                eventInfo += ` | Time Slot: ${unifiedFormData.workshopTimeSlot}`;
              }

              // Add participant details (name and age)
              if (
                formData.selectedEvents.length === 1 &&
                unifiedFormData.participants &&
                unifiedFormData.participants.length > 0
              ) {
                // Single event - use legacy participants array
                const participantDetails = unifiedFormData.participants
                  .filter((participant) => participant.name?.trim() && participant.ageGroup)
                  .map((participant) => {
                    return `${participant.name} - Age: ${participant.ageGroup}`;
                  })
                  .join(', ');

                if (participantDetails) {
                  eventInfo += ` | Participants: ${participantDetails}`;
                }
              } else if (formData.selectedEvents.length > 1 && unifiedFormData.eventParticipants) {
                // Multiple events - use individual event participants
                const eventParticipantData = unifiedFormData.eventParticipants[eventId];
                if (
                  eventParticipantData &&
                  eventParticipantData.participants &&
                  eventParticipantData.participants.length > 0
                ) {
                  const participantDetails = eventParticipantData.participants
                    .filter((participant) => participant.name?.trim() && participant.ageGroup)
                    .map((participant) => {
                      return `${participant.name} - Age: ${participant.ageGroup}`;
                    })
                    .join(', ');

                  if (participantDetails) {
                    eventInfo += ` | Participants: ${participantDetails}`;
                  }
                }
              }
            }

            return eventInfo;
          } else if (isDahiHandiEvent(eventTicket.name)) {
            // For Dahi Handi events - include team name if provided
            let eventInfo = `Event: ${eventTicket.name}`;

            if (unifiedFormData?.participantOrGroupName) {
              eventInfo += ` | Team Name: ${unifiedFormData.participantOrGroupName}`;
            }

            // Add participant details if available
            if (
              formData.selectedEvents.length === 1 &&
              unifiedFormData?.participants &&
              unifiedFormData.participants.length > 0
            ) {
              // Single event - use legacy participants array
              const participantDetails = unifiedFormData.participants
                .filter((participant) => participant.name?.trim() && participant.ageGroup)
                .map((participant) => {
                  return `${participant.name} - Age: ${participant.ageGroup}`;
                })
                .join(', ');

              if (participantDetails) {
                eventInfo += ` | Participants: ${participantDetails}`;
              }
            } else if (formData.selectedEvents.length > 1 && unifiedFormData?.eventParticipants) {
              // Multiple events - use individual event participants
              const eventParticipantData = unifiedFormData.eventParticipants[eventId];
              if (
                eventParticipantData &&
                eventParticipantData.participants &&
                eventParticipantData.participants.length > 0
              ) {
                const participantDetails = eventParticipantData.participants
                  .filter((participant) => participant.name?.trim() && participant.ageGroup)
                  .map((participant) => {
                    return `${participant.name} - Age: ${participant.ageGroup}`;
                  })
                  .join(', ');

                if (participantDetails) {
                  eventInfo += ` | Participants: ${participantDetails}`;
                }
              }
            }

            return eventInfo;
          } else if (isKidsGamesEvent(eventTicket.name)) {
            // For Kids Games events - include parent/guardian name if provided
            let eventInfo = `Event: ${eventTicket.name}`;

            if (unifiedFormData?.participantOrGroupName) {
              eventInfo += ` | Parent/Guardian: ${unifiedFormData.participantOrGroupName}`;
            }

            // Add participant details if available
            if (
              formData.selectedEvents.length === 1 &&
              unifiedFormData?.participants &&
              unifiedFormData.participants.length > 0
            ) {
              // Single event - use legacy participants array
              const participantDetails = unifiedFormData.participants
                .filter((participant) => participant.name?.trim() && participant.ageGroup)
                .map((participant) => {
                  return `${participant.name} - Age: ${participant.ageGroup}`;
                })
                .join(', ');

              if (participantDetails) {
                eventInfo += ` | Participants: ${participantDetails}`;
              }
            } else if (formData.selectedEvents.length > 1 && unifiedFormData?.eventParticipants) {
              // Multiple events - use individual event participants
              const eventParticipantData = unifiedFormData.eventParticipants[eventId];
              if (
                eventParticipantData &&
                eventParticipantData.participants &&
                eventParticipantData.participants.length > 0
              ) {
                const participantDetails = eventParticipantData.participants
                  .filter((participant) => participant.name?.trim() && participant.ageGroup)
                  .map((participant) => {
                    return `${participant.name} - Age: ${participant.ageGroup}`;
                  })
                  .join(', ');

                if (participantDetails) {
                  eventInfo += ` | Participants: ${participantDetails}`;
                }
              }
            }

            return eventInfo;
          } else {
            // For other free events (online interactive session, etc.) - only event name
            return `Event: ${eventTicket.name}`;
          }
        }

        return null;
      })
      .filter(Boolean)
      .join('; ');

    return participationEventDetails;
  };

  // Create a unified registration function to eliminate duplication
  const createEventRegistration = async (isForPayment: boolean = false) => {
    // Build comment with main form data and specialized form data
    const comment = buildParticipantDetailsComment();

    let payload;

    // Check if this is a free registration (total fees <= 1)
    const isFreeRegistration = totalFees <= 1;
    const hasParticipationEvents = formData.selectedEvents.length > 0;

    if (hasParticipationEvents && !isFreeRegistration) {
      // Use new payload structure for paid participation events
      payload = {
        contactInformation: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email.toLowerCase(),
          phoneNumber: `${formData.countryCode}${formData.phone}`,
          consentToContact: true,
        },
        personalInformation: {
          country: 'United States',
          state: 'Tx',
          city: formData.city,
          zipCode: '75013',
          age: 40,
          gender: 'female',
        },
        saveForFutureUse: true,
        discoveryMethod: '',
        ticketType: (() => {
          // Find the ticket with the highest price among selected events
          let highestPriceTicket: EventTicket | undefined = undefined;
          let highestPrice = 0;

          for (const eventId of formData.selectedEvents) {
            const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
            if (eventTicket && eventTicket.price > highestPrice) {
              highestPrice = eventTicket.price;
              highestPriceTicket = eventTicket;
            }
          }

          return highestPriceTicket ? highestPriceTicket.name : '';
        })(),
        familyMembers: [],
        promocode: '',
        registrationFormat: 'in_person',
        eventUuid: uuid,
        currency: 'usd',
        eventAddons: [],
        additionalInformation: {
          arrivalDate: new Date().toISOString().split('T')[0],
          arrivalTime: '00:00:00',
          departureDate: new Date().toISOString().split('T')[0],
          departureTime: '00:00:00',
        },
        comment: comment,
        paymentService: 'stripe',
      };
    } else {
      // Use complete payload structure for free participation events and general registration
      payload = {
        contactInformation: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email.toLowerCase(),
          phoneNumber: `${formData.countryCode}${formData.phone}`,
          consentToContact: true,
        },
        personalInformation: {
          city: formData.city,
        },

        eventUuid: uuid,

        comment: comment,
      };
    }

    const response = await fetch('https://api.jkyog.org/api/event-registration/create-event-registration', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let errorMessage = 'Registration failed. Please try again.';

      try {
        const errorData = (await response.json()) as { message?: string; error?: string };
        errorMessage = errorData.message || errorData.error || errorMessage;
      } catch (parseError) {
        console.error('Failed to parse error response:', parseError);
      }

      throw new Error(errorMessage);
    }

    // Check if response has content before trying to parse JSON
    const responseText = await response.text();

    if (responseText.trim() === '') {
      // Empty response for free registrations - return success
      return { success: true };
    }

    // Try to parse JSON if there's content
    try {
      const parsedResponse = JSON.parse(responseText) as { success: boolean; clientSecret?: string };
      return parsedResponse;
    } catch (parseError) {
      console.error('Failed to parse JSON response:', parseError);
      // If JSON parsing fails, return success for free registrations
      if (!isForPayment) {
        return { success: true };
      }
      throw new Error('Invalid response format from server');
    }
  };

  const submitRegistration = async () => {
    setIsSubmitting(true);
    setFeedback('Submitting...');
    setShowWhatsAppLink(false);

    if (formData.joinWhatsApp) {
      window.open('https://rktdallas.live/JoinWhatsApp/RKTInspirations', '_blank');
    }

    try {
      await createEventRegistration(false);

      setFeedback('Thank you! Your submission has been received!');
      setShowWhatsAppLink(true);
      setIsSubmitted(true);

      // Call the signups API after successful free registration
      void callSignupsAPI();

      // Reset all form data
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        city: '',
        countryCode: '+1',
        joinWhatsApp: true,
        selectedEvents: [],
      });
      setUnifiedFormData(null);
    } catch (error) {
      console.error('Registration error:', error);
      setFeedback(
        error instanceof Error ? error.message : 'Network error. Please check your connection and try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Error message component
  const ErrorMessage = ({ error }: { error: string }) => (
    <p className="mt-2 flex items-center text-xs font-medium text-red-300">
      <svg className="mr-1.5 size-3" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
          clipRule="evenodd"
        />
      </svg>
      {error}
    </p>
  );

  // Checkout Form Component
  const CheckoutFormComponent = () => {
    return (
      <div className="rounded-3xl border border-white/20 bg-primaryLight p-6 shadow-2xl backdrop-blur-xl md:p-8">
        <div className="mb-8 text-center">
          <h3 className="mb-4 text-2xl font-marcellus font-bold text-black">Complete Your Payment</h3>
          <p className="text-black/80">Please enter your payment details to complete your registration.</p>
        </div>
        {/* Back Button */}
        <div className="my-6 flex justify-start">
          <button
            type="button"
            onClick={() => {
              setClientSecret(null);
              setShowPaymentSummary(false);
            }}
            className="rounded-2xl border border-white/20 bg-primaryDark px-4 py-2 text-sm font-bold text-white transition-all duration-300 hover:bg-white/20"
          >
            Back to Registration
          </button>
        </div>
        <Elements
          options={{
            clientSecret: clientSecret!,
            loader: 'always',
            appearance: {
              variables: {
                borderRadius: '20px',
              },
            },
          }}
          stripe={getStripe()}
        >
          <CheckoutForm
            email={formData.email}
            firstName={formData.firstName}
            lastName={formData.lastName}
            phoneNumber={`${formData.countryCode}${formData.phone}`}
            amount={totalFees}
            currency="USD"
            event="janmashtami"
            onPaymentSuccess={handlePaymentSuccess}
          />
        </Elements>
      </div>
    );
  };

  // Handle payment success
  const handlePaymentSuccess = () => {
    setPaymentSuccess(true);
    setClientSecret(null);
    setShowPaymentSummary(false);
    setFeedback(
      'Thank you! Your payment has been processed successfully and your registration is complete! A confirmation email has been sent to your email address.',
    );
    setShowWhatsAppLink(true);
    setIsSubmitted(true);

    // Call the signups API after successful payment
    void callSignupsAPI();
  };

  // Function to call the signups API
  const callSignupsAPI = async () => {
    try {
      // Prepare the signups API payload
      const signupsPayload = {
        contactDetails: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          phoneNumber: `${formData.countryCode}${formData.phone}`,
          email: formData.email,
        },
        comment: buildParticipantDetailsComment(),
        selectedSignupsOpportunities: formData.selectedEvents.map((eventId) => {
          const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
          const eventName = eventTicket ? eventTicket.name.toLowerCase() : '';

          // Map event names to specific IDs
          let staticEventId = 0;
          if (eventName.includes('kids games')) {
            staticEventId = 24;
          } else if (eventName.includes('krishna jhoolan making workshop')) {
            staticEventId = 9;
          } else if (eventName.includes('open stage: group singing')) {
            staticEventId = 10;
          } else if (eventName.includes('open stage: group dance')) {
            staticEventId = 11;
          } else if (eventName.includes('online interactive session')) {
            staticEventId = 14;
          } else if (eventName.includes('open stage: solo dance')) {
            staticEventId = 15;
          } else if (eventName.includes('dahi handi')) {
            staticEventId = 16;
          } else if (eventName.includes('open stage: solo singing')) {
            staticEventId = 13;
          } else if (eventName.includes('fancy dress')) {
            staticEventId = 12;
          }

          return {
            id: staticEventId,
            title: eventTicket ? eventTicket.name : 'Unknown Event',
          };
        }),
        slug: 'janmashtami',
      };

      // Make the API call
      const response = await fetch('https://api.jkyog.org/api/signups', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(signupsPayload),
      });

      if (!response.ok) {
        console.warn('Signups API call failed:', response.status, response.statusText);
      } else {
        console.log('Signups API call successful');
      }
    } catch (error) {
      console.warn('Error calling signups API:', error);
      // Don't show error to user as this is a background API call
    }
  };

  // Payment Summary Component
  const handleProceedToPayment = async () => {
    setIsSubmitting(true);
    setFeedback('Processing payment...');

    try {
      const data = await createEventRegistration(true);

      // Set client secret to show checkout form inline
      setClientSecret(data.clientSecret as string);
      setIsSubmitting(false);
    } catch (error) {
      console.error('Payment setup error:', error);
      setFeedback(error instanceof Error ? error.message : 'Technical error. Please try again later.');
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section className="relative bg-primary px-6 py-16 md:px-8 md:py-24 lg:px-12" id="registration">
        <div className="relative mx-auto max-w-7xl">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
            <p className="text-gray-100">Loading events...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-primaryDark px-6 py-16 md:px-8 md:py-24 lg:px-12" id="registration">
      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="mb-4 text-center text-3xl md:text-4xl font-marcellus font-bold text-white lg:text-5xl leading-tight">
            Register Now
          </h2>
          <div className="w-16 h-1 bg-white/30 mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-100 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Join us for the most divine celebration of Lord Krishna&apos;s birth. Experience the magic of Janmashtami
            with our community.
          </p>
        </div>

        {/* Forms Container - Mobile First Layout */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-8 items-start">
          {/* Event Registration Details - Mobile Only */}
          <div className="lg:hidden p-4 bg-white/8 rounded-2xl border border-white/20">
            <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wide">Event Registration Details</h4>
            <div className="space-y-2 text-xs text-white/80">
              <p>
                • <strong>Fancy Dress Competition:</strong> Walk-in only on the day of the event. Online registration
                closed.
              </p>
              <p>
                • <strong>Krishna Jhoolan Making Workshop:</strong> Free Workshop.
              </p>
              <p>
                • <strong>Open Stage Performance:</strong> $60-$120 registration fee based on participation type.
              </p>
              <p>
                • <strong>Dahi Handi:</strong> Open to all participants (Free).{' '}
                <span className="text-yellow-300 font-medium">Mandatory practice sessions for all participants.</span>
              </p>
              <p>
                • <strong>Kids Games:</strong> Free games and activities for children.
              </p>

              <p className="text-yellow-300 font-medium">Note: You can select multiple participation events.</p>
            </div>
          </div>

          {/* Main Registration Form */}
          <div className="flex flex-col">
            {!isSubmitted && !showPaymentSummary && (
              <div className="bg-primaryLight backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/20 shadow-2xl">
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Personal Information Section */}
                  <div className="space-y-4">
                    {/* Name Fields - 2 Columns */}

                    <InputField
                      id="firstName"
                      name="firstName"
                      label="First Name"
                      placeholder="Enter your first name"
                      tabIndex={1}
                      value={formData.firstName || ''}
                      onChange={handleChange}
                      error={errors.firstName}
                    />
                    <InputField
                      id="lastName"
                      name="lastName"
                      label="Last Name"
                      placeholder="Enter your last name"
                      tabIndex={2}
                      value={formData.lastName || ''}
                      onChange={handleChange}
                      error={errors.lastName}
                    />

                    <InputField
                      id="email"
                      name="email"
                      label="Email Address"
                      type="email"
                      placeholder="Enter your email address"
                      tabIndex={3}
                      value={formData.email || ''}
                      onChange={handleChange}
                      error={errors.email}
                    />
                    <InputField
                      id="city"
                      name="city"
                      label="City"
                      placeholder="Enter your city"
                      tabIndex={4}
                      value={formData.city || ''}
                      onChange={handleChange}
                      error={errors.city}
                    />
                    {/* Phone Number */}
                    <div className="group">
                      <label className="block text-xs font-semibold text-black mb-2 uppercase tracking-wide">
                        Phone Number *
                      </label>
                      <div className="flex gap-2">
                        <select
                          id="countryCode"
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className="w-24 px-3 py-3.5 bg-white/10 border border-primaryDark/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-primaryDark/40 text-black transition-all duration-300 text-sm font-medium"
                          required
                          tabIndex={5}
                        >
                          {COUNTRY_CODES.map((code) => (
                            <option key={code.code} value={code.code} className="bg-white text-black">
                              {code.code}
                            </option>
                          ))}
                        </select>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone || ''}
                          onChange={handleChange}
                          className={`flex-1 px-4 py-3.5 bg-white/10 border border-primaryDark/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-primaryDark/40 text-black placeholder:text-black/50 transition-all duration-300 text-sm font-medium ${
                            errors.phone
                              ? 'border-red-400/60 focus:ring-red-400/20'
                              : 'border-primaryDark/20 hover:border-white/30'
                          }`}
                          placeholder="Enter your phone number"
                          required
                          tabIndex={6}
                        />
                      </div>
                      {errors.phone && <ErrorMessage error={errors.phone} />}
                    </div>
                  </div>

                  {/* Events Selection Section */}
                  <div className="space-y-5">
                    {/* Participation Events Selection */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-bold text-black uppercase tracking-wide">
                          Participation Events
                        </label>
                        <span className="text-black/60 text-xs bg-white/10 px-2 py-1 rounded-full">
                          {formData.selectedEvents.some((eventId) => {
                            const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
                            return eventTicket && eventTicket.price > 1;
                          })
                            ? 'Paid Event - Only One Allowed'
                            : 'Optional - Select One or More'}
                        </span>
                      </div>

                      {/* Information about paid events */}
                      {formData.selectedEvents.some((eventId) => {
                        const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
                        return eventTicket && eventTicket.price > 1;
                      }) && (
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex items-center text-blue-800 text-sm">
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span>
                              <strong>Paid Event Selected:</strong> Only one paid event can be selected at a time. The
                              price depends on the ticket type, so other events cannot be combined with paid events.
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Fancy Dress Walk-in Notice */}
                      <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                        <div className="flex items-center text-amber-800 text-sm">
                          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" />
                          </svg>
                          <span>
                            <strong>Fancy Dress Competition:</strong> Online registration is closed. This event is now
                            walk-in only on the day of the event.
                          </span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {participationEvents.map((event) => {
                          const isSelected = formData.selectedEvents.includes(event.id.toString());
                          //const isPaidEvent = event.price > 1;
                          const hasPaidEventSelected = formData.selectedEvents.some((eventId) => {
                            const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
                            return eventTicket && eventTicket.price > 1;
                          });
                          const isDisabled = !isSelected && hasPaidEventSelected;

                          return (
                            <div
                              key={event.id}
                              className={`relative transition-all duration-300 p-3 rounded-2xl border ${
                                isDisabled
                                  ? 'cursor-not-allowed opacity-50 bg-gray-100 border-gray-300'
                                  : isSelected
                                    ? 'cursor-pointer bg-white/15 border-primaryDark/40 shadow-lg hover:scale-[1.02] hover:shadow-lg'
                                    : 'cursor-pointer bg-white/5 border-primaryDark/20 hover:border-white/30 hover:bg-white/8 hover:scale-[1.02] hover:shadow-lg'
                              }`}
                              onClick={() => {
                                if (!isDisabled) {
                                  handleEventSelection(event.id.toString(), !isSelected);
                                }
                              }}
                            >
                              <div className="flex items-start space-x-3">
                                <div className="relative mt-0.5">
                                  <input
                                    type="checkbox"
                                    id={event.id.toString()}
                                    checked={formData.selectedEvents.includes(event.id.toString())}
                                    onChange={(e) => handleEventSelection(event.id.toString(), e.target.checked)}
                                    disabled={isDisabled}
                                    className="sr-only"
                                  />
                                  <div
                                    className={`flex items-center justify-center w-5 h-5 rounded-lg border-2 transition-all duration-300 ${
                                      formData.selectedEvents.includes(event.id.toString())
                                        ? 'bg-primary border-primary text-black'
                                        : 'border-primaryDark/40'
                                    }`}
                                  >
                                    {formData.selectedEvents.includes(event.id.toString()) && (
                                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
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
                                  <div className="text-sm font-semibold text-black leading-tight mb-1">
                                    {event.name}
                                    {isDisabled && (
                                      <span className="ml-2 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                        (Unavailable - Paid event selected)
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-xs text-black/70 flex items-center">
                                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                      <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                                      <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
                                        clipRule="evenodd"
                                      />
                                    </svg>
                                    {event.price === 1 ? 'Free' : `$${event.price}`}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Total Calculation */}
                  {formData.selectedEvents.length > 0 && (
                    <div className="p-4 bg-white/8 rounded-2xl border border-white/20">
                      <h4 className="text-black font-semibold mb-3 text-sm uppercase tracking-wide">Fee Breakdown</h4>
                      <div className="space-y-2">
                        {formData.selectedEvents.map((eventId) => {
                          const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
                          if (eventTicket) {
                            const isGroupEvent = eventTicket.name.toLowerCase().includes('group');
                            const eventParticipantData = unifiedFormData?.eventParticipants?.[eventId];
                            const participantCount = eventParticipantData?.totalNumberOfParticipants
                              ? parseInt(eventParticipantData.totalNumberOfParticipants)
                              : 1;

                            if (eventTicket.price === 1) {
                              return (
                                <div key={eventId} className="flex justify-between text-black/90 text-sm">
                                  <span>{eventTicket.name}</span>
                                  <span className="font-semibold">Free</span>
                                </div>
                              );
                            } else if (isGroupEvent) {
                              return (
                                <div key={eventId} className="flex justify-between text-black/90 text-sm">
                                  <span>{eventTicket.name} (Group Event)</span>
                                  <span className="font-semibold">${eventTicket.price.toFixed(2)}</span>
                                </div>
                              );
                            } else {
                              const eventTotal = eventTicket.price * participantCount;
                              return (
                                <div key={eventId} className="flex justify-between text-black/90 text-sm">
                                  <div>
                                    <span>{eventTicket.name}</span>
                                    {participantCount > 1 && (
                                      <span className="text-black/60 ml-1">
                                        ({participantCount} × ${eventTicket.price.toFixed(2)})
                                      </span>
                                    )}
                                  </div>
                                  <span className="font-semibold">${eventTotal.toFixed(2)}</span>
                                </div>
                              );
                            }
                          }
                          return null;
                        })}
                        <div className="border-t border-white/20 pt-3 mt-3">
                          <div className="flex justify-between text-black font-bold text-lg">
                            <span>Total Amount</span>
                            <span>{totalFees === 0 ? 'Free' : `$${totalFees.toFixed(2)}`}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* WhatsApp Section */}
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3 p-3 rounded-2xl bg-white/8 border border-primaryDark/20 hover:bg-primaryDark/10 transition-all duration-300">
                      <div className="relative mt-0.5">
                        <input
                          type="checkbox"
                          id="joinWhatsApp"
                          name="joinWhatsApp"
                          checked={formData.joinWhatsApp}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <label
                          htmlFor="joinWhatsApp"
                          className={`flex items-center justify-center w-5 h-5 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                            formData.joinWhatsApp
                              ? 'bg-green-500 border-green-500 text-black'
                              : 'border-white/40 hover:border-green-400'
                          }`}
                        >
                          {formData.joinWhatsApp && (
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          )}
                        </label>
                      </div>
                      <div className="flex-1">
                        <label
                          htmlFor="joinWhatsApp"
                          className="text-sm font-semibold text-black cursor-pointer flex items-center"
                        >
                          <FontAwesomeIcon icon={faWhatsapp} className="text-green-400 mr-2 text-base" />
                          Join RKT WhatsApp Inspirations
                        </label>
                        <p className="text-xs text-black/70 mt-1 leading-relaxed">
                          Stay connected with daily spiritual inspirations and temple updates.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button - Desktop Only */}
                  <div className="hidden lg:block w-full">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full rounded-2xl px-6 py-4 text-base font-bold shadow-lg transition-all duration-300 ${
                        isSubmitting
                          ? 'cursor-not-allowed bg-gray-500 shadow-none'
                          : 'bg-primaryDark text-white hover:scale-[1.02] hover:bg-primary hover:shadow-xl'
                      }`}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center space-x-3">
                          <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                          <span>Submitting...</span>
                        </div>
                      ) : totalFees > 1 ? (
                        `Complete Registration - $${totalFees.toFixed(2)}`
                      ) : (
                        'Complete Free Registration'
                      )}
                    </button>
                  </div>

                  {/* Terms & Conditions */}
                  <div className="text-center pt-4">
                    <p className="text-xs text-black/60">
                      By registering, you acknowledge the{' '}
                      <button
                        type="button"
                        onClick={() => setShowTermsModal(true)}
                        className="text-black/80 hover:text-black underline transition-colors duration-200 cursor-pointer"
                      >
                        Terms & Conditions
                      </button>
                    </p>
                  </div>
                </form>
              </div>
            )}

            {showPaymentSummary && !clientSecret && (
              <PaymentSummary
                formData={formData}
                eventTickets={eventTickets}
                totalFees={totalFees}
                isSubmitting={isSubmitting}
                setShowPaymentSummary={setShowPaymentSummary}
                handleProceedToPayment={handleProceedToPayment}
                unifiedFormData={unifiedFormData}
              />
            )}
            {clientSecret && <CheckoutFormComponent />}

            {isSubmitted && (
              /* Success Message Container */
              <div className="bg-white/8 backdrop-blur-sm rounded-3xl p-10 border border-white/20 shadow-2xl">
                <div className="flex flex-col items-center justify-center space-y-8">
                  {/* Success Icon */}
                  <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center border-2 border-white/20">
                    <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>

                  {/* Success Message */}
                  <div className="text-center">
                    <h3 className="text-3xl font-marcellus font-bold text-white mb-4">
                      {paymentSuccess ? 'Payment & Registration Successful!' : 'Registration Successful!'}
                    </h3>
                    <p className="text-primary text-xl mb-8 leading-relaxed">{feedback}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    {showWhatsAppLink && (
                      <a
                        href="https://rktdallas.live/JoinWhatsApp/RKTInspirations"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-3 bg-green-500 hover:bg-green-600 text-black font-bold px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl"
                      >
                        <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
                        <span>Join WhatsApp Group</span>
                      </a>
                    )}

                    {paymentSuccess && (
                      <button
                        onClick={() => {
                          setPaymentSuccess(false);
                          setIsSubmitted(false);
                          setShowWhatsAppLink(false);
                          setFeedback('');
                          setFormData({
                            firstName: '',
                            lastName: '',
                            email: '',
                            phone: '',
                            city: '',
                            countryCode: '+1',
                            joinWhatsApp: true,
                            selectedEvents: [],
                          });
                          setUnifiedFormData(null);
                        }}
                        className="inline-flex items-center space-x-3 bg-primary hover:bg-primaryDark text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl"
                      >
                        <span>Register for More Events</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Event Registration Form - Mobile Only */}
          {showUnifiedForm && !showPaymentSummary && !clientSecret && (
            <div className="lg:hidden bg-primaryLight backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/20 shadow-xl w-full max-w-none">
              <h3 className="text-base font-bold text-black mb-3 uppercase tracking-wide">Event Registration Form</h3>
              <EventForm
                selectedEvents={formData.selectedEvents}
                onFormDataChange={handleUnifiedFormDataChange}
                errors={errors}
                eventTickets={eventTickets}
              />
            </div>
          )}

          {/* Submit Button - Mobile Only */}
          {!isSubmitted && !showPaymentSummary && !clientSecret && (
            <div className="lg:hidden w-full">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  const form = document.querySelector('form');
                  if (form) {
                    form.dispatchEvent(new Event('submit', { bubbles: true }));
                  }
                }}
                disabled={isSubmitting}
                className={`w-full rounded-2xl px-6 py-4 text-base font-bold shadow-lg transition-all duration-300 ${
                  isSubmitting
                    ? 'cursor-not-allowed bg-gray-500 shadow-none'
                    : 'bg-primary text-white hover:scale-[1.02] hover:bg-primary hover:shadow-xl'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent"></div>
                    <span>Submitting...</span>
                  </div>
                ) : totalFees > 1 ? (
                  `Complete Registration - $${totalFees.toFixed(2)}`
                ) : (
                  'Complete Free Registration'
                )}
              </button>
            </div>
          )}

          {/* Desktop Sidebar - Event Registration Details and Form */}
          <div className="hidden lg:flex flex-col space-y-4">
            {/* Event Registration Details - Desktop Only */}
            <div className="p-4 bg-white/8 rounded-2xl border border-white/20">
              <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wide">Event Registration Details</h4>
              <div className="space-y-2 text-xs text-primaryLight">
                <p>
                  • <strong>Fancy Dress Competition:</strong> Walk-in only on the day of the event. Online registration
                  closed.
                </p>
                <p>
                  • <strong>Krishna Jhoolan Making Workshop:</strong> Free Workshop.
                </p>
                <p>
                  • <strong>Open Stage Performance:</strong> $60-$120 registration fee based on participation type.
                </p>
                <p>
                  • <strong>Dahi Handi:</strong> Open to all participants (Free).{' '}
                  <span className="text-yellow-300 font-medium">Mandatory practice sessions for all participants.</span>
                </p>
                <p>
                  • <strong>Kids Games:</strong> Free games and activities for children.
                </p>

                <p className="font-medium text-yellow-300">Note: You can select multiple participation events.</p>
              </div>
            </div>

            {/* Unified Event Form - Desktop Only */}
            {showUnifiedForm && !showPaymentSummary && !clientSecret && (
              <div className="bg-primaryLight backdrop-blur-sm rounded-2xl p-4 border border-white/20 shadow-xl">
                <h3 className="text-base font-bold text-black mb-3 uppercase tracking-wide">Event Registration Form</h3>
                <EventForm
                  selectedEvents={formData.selectedEvents}
                  onFormDataChange={handleUnifiedFormDataChange}
                  errors={errors}
                  eventTickets={eventTickets}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Terms and Conditions Modal */}
      <TermsModal showTermsModal={showTermsModal} setShowTermsModal={setShowTermsModal} />
    </section>
  );
};

export default RegistrationForm;
