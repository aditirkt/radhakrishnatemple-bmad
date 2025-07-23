'use client';

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';

import EventForm from './EventForm';
import { CheckoutForm } from '../payment-summary/checkout-form';

interface RegistrationFormProps {
  uuid?: string;
}

// Create a singleton Stripe instance
let stripePromise: Promise<any> | null = null;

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
  createdAt: string;
  updatedAt: string;
  id: number;
  type: string;
  name: string;
  minage: number;
  maxage: number;
  price: number;
  currency: string;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
}

interface UnifiedFormData {
  participantOrGroupName?: string;
  totalNumberOfParticipants?: string;
  ageGroup?: string;
  participationType?: string;
  participants?: Array<{
    name: string;
    ageGroup: string;
  }>;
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
      className={`w-full rounded-2xl border bg-white/10 px-4 py-3.5 text-sm font-medium text-black placeholder:text-black/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-primaryDark/40 ${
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

  // Memoized computed values
  const showUnifiedForm = useMemo(
    () =>
      formData.selectedEvents.length > 0 &&
      eventTickets.some(
        (ticket) =>
          ticket.name.toLowerCase().includes('fancy dress') ||
          ticket.name.toLowerCase().includes('kids') ||
          ticket.name.toLowerCase().includes('open stage'),
      ),
    [formData.selectedEvents, eventTickets],
  );

  const participationEvents = useMemo(
    () =>
      eventTickets.filter(
        (ticket) =>
          ticket.name.toLowerCase().includes('fancy dress') ||
          ticket.name.toLowerCase().includes('kids') ||
          ticket.name.toLowerCase().includes('open stage'),
      ),
    [eventTickets],
  );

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
    const nameRegex = /^[a-zA-Z\s\-'\.]+$/;
    return nameRegex.test(name) && name.trim().length >= 2;
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};
    console.log('Starting form validation');

    // Main form validation - Enhanced to match event registration system
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (!validateName(formData.firstName)) {
      newErrors.firstName = 'First name should not contain numbers or special characters';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (!validateName(formData.lastName)) {
      newErrors.lastName = 'Last name should not contain numbers or special characters';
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

    // Events are optional - no validation needed

    // Unified form validation - only validate if unified form data exists and has been started
    if (showUnifiedForm && unifiedFormData) {
      // Only validate if the user has started filling out the unified form
      const hasStartedUnifiedForm =
        unifiedFormData.participantOrGroupName ||
        unifiedFormData.totalNumberOfParticipants ||
        unifiedFormData.ageGroup ||
        unifiedFormData.participationType;

      if (hasStartedUnifiedForm) {
        if (!unifiedFormData.participantOrGroupName?.trim()) {
          newErrors.unified_participantOrGroupName = 'Participant or group name is required';
        }
        if (!unifiedFormData.totalNumberOfParticipants) {
          newErrors.unified_totalNumberOfParticipants = 'Total number of participants is required';
        } else if (
          parseInt(unifiedFormData.totalNumberOfParticipants) < 1 ||
          parseInt(unifiedFormData.totalNumberOfParticipants) > 10
        ) {
          newErrors.unified_totalNumberOfParticipants = 'Total number of participants must be between 1 and 10';
        }

        // Validate age group for Fancy Dress and Kids Fest
        if (
          formData.selectedEvents.some((eventId) => {
            const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
            return (
              eventTicket &&
              (eventTicket.name.toLowerCase().includes('fancy dress') ||
                eventTicket.name.toLowerCase().includes('kids'))
            );
          }) &&
          !unifiedFormData.ageGroup
        ) {
          newErrors.unified_ageGroup = 'Age group is required';
        }

        // Validate that selected age group is within allowed range for all selected events
        if (unifiedFormData.ageGroup && formData.selectedEvents.length > 0) {
          const isValidAgeGroup = formData.selectedEvents.every((eventId) => {
            const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
            if (!eventTicket) return false;

            // Parse the selected age group
            let selectedMinAge, selectedMaxAge;
            const ageGroup = unifiedFormData.ageGroup!;
            if (ageGroup === 'adult') {
              selectedMinAge = 18;
              selectedMaxAge = 18;
            } else if (ageGroup.includes('group-')) {
              // Handle group-a, group-b, etc. for fancy dress
              const groupMap: { [key: string]: { min: number; max: number } } = {
                'group-a': { min: 0, max: 3 },
                'group-b': { min: 4, max: 5 },
                'group-c': { min: 6, max: 8 },
                'group-d': { min: 9, max: 17 },
              };
              const group = groupMap[ageGroup];
              if (group) {
                selectedMinAge = group.min;
                selectedMaxAge = group.max;
              } else {
                return false;
              }
            } else if (ageGroup.includes('-')) {
              [selectedMinAge, selectedMaxAge] = ageGroup.split('-').map(Number);
            } else {
              return false;
            }

            // Check for overlap between age ranges instead of complete containment
            return selectedMinAge <= eventTicket.maxage && selectedMaxAge >= eventTicket.minage;
          });

          if (!isValidAgeGroup) {
            newErrors.unified_ageGroup = 'Selected age group is not valid for one or more selected events';
          }
        }

        // Remove participation type validation as requested
        // The participation type is now optional

        // Validate individual participants if more than 1
        if (
          unifiedFormData.participants &&
          unifiedFormData.totalNumberOfParticipants &&
          parseInt(unifiedFormData.totalNumberOfParticipants) > 1
        ) {
          unifiedFormData.participants.forEach((participant, index: number) => {
            if (!participant.name?.trim()) {
              newErrors[`unified_participant_${index}_name`] = `Participant ${index + 1} name is required`;
            }
            if (!participant.ageGroup) {
              newErrors[`unified_participant_${index}_ageGroup`] = `Participant ${index + 1} age group is required`;
            } else {
              // Validate individual participant age group
              const isValidParticipantAgeGroup = formData.selectedEvents.every((eventId) => {
                const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
                if (!eventTicket) return false;

                // Parse the participant's age group
                let participantMinAge, participantMaxAge;
                const participantAgeGroup = participant.ageGroup;
                if (participantAgeGroup === 'adult') {
                  participantMinAge = 18;
                  participantMaxAge = 18;
                } else if (participantAgeGroup.includes('group-')) {
                  // Handle group-a, group-b, etc. for fancy dress
                  const groupMap: { [key: string]: { min: number; max: number } } = {
                    'group-a': { min: 0, max: 3 },
                    'group-b': { min: 4, max: 5 },
                    'group-c': { min: 6, max: 8 },
                    'group-d': { min: 9, max: 17 },
                  };
                  const group = groupMap[participantAgeGroup];
                  if (group) {
                    participantMinAge = group.min;
                    participantMaxAge = group.max;
                  } else {
                    return false;
                  }
                } else if (participantAgeGroup.includes('-')) {
                  [participantMinAge, participantMaxAge] = participantAgeGroup.split('-').map(Number);
                } else {
                  return false;
                }

                // Check for overlap between age ranges instead of complete containment
                return participantMinAge <= eventTicket.maxage && participantMaxAge >= eventTicket.minage;
              });

              if (!isValidParticipantAgeGroup) {
                newErrors[`unified_participant_${index}_ageGroup`] =
                  `Participant ${index + 1} age group is not valid for one or more selected events`;
              }
            }
          });
        }
      }
    }

    setErrors(newErrors);
    const isValid = Object.keys(newErrors).length === 0;
    console.log('Form validation result:', isValid, 'Errors:', newErrors);
    return isValid;
  };

  // Calculate total fees
  const calculateTotalFees = (): number => {
    let total = 0;

    // Calculate fees for selected events based on API data
    formData.selectedEvents.forEach((eventId) => {
      const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
      if (eventTicket) {
        total += eventTicket.price;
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

  const totalFees = useMemo(() => calculateTotalFees(), [formData.selectedEvents, unifiedFormData?.participationType]);

  // Event handlers
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const finalValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData((prev) => ({ ...prev, [name]: finalValue }));
  }, []);

  const handleEventSelection = (eventId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      selectedEvents: checked ? [...prev.selectedEvents, eventId] : prev.selectedEvents.filter((id) => id !== eventId),
    }));
  };

  const handleUnifiedFormDataChange = (data: UnifiedFormData) => {
    setUnifiedFormData(data);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submission started');

    if (!validateForm()) {
      console.log('Form validation failed');
      setFeedback('Please fix the errors below before submitting.');
      return;
    }
    console.log('Form validation passed');

    // Check if total fees are >= $1, if so show payment summary
    if (totalFees >= 1) {
      setShowPaymentSummary(true);
      return;
    }

    // For free registrations, proceed with direct submission
    await submitRegistration();
  };

  const submitRegistration = async () => {
    setIsSubmitting(true);
    setFeedback('Submitting...');
    setShowWhatsAppLink(false);

    if (formData.joinWhatsApp) {
      window.open('https://rktdallas.live/JoinWhatsApp/RKTInspirations', '_blank');
    }

    const formattedPhone = `${formData.countryCode}${formData.phone}`;

    // Build comment with main form data and specialized form data
    let comment = '';

    // Check if any participation events are selected
    const hasParticipationEvents = formData.selectedEvents.length > 0;

    if (hasParticipationEvents) {
      // Build detailed comment for participation events
      const participationEventDetails = formData.selectedEvents
        .map((eventId: string) => {
          const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
          if (!eventTicket) return null;

          let eventInfo = `Event: ${eventTicket.name}`;

          // Add price information only if price is greater than 0
          if (eventTicket.price > 0) {
            eventInfo += ` | Price: $${eventTicket.price}`;
          }

          // Add unified form data if available
          if (unifiedFormData) {
            if (unifiedFormData.participantOrGroupName) {
              eventInfo += ` | Participant/Group: ${unifiedFormData.participantOrGroupName}`;
            }

            if (unifiedFormData.totalNumberOfParticipants) {
              eventInfo += ` | Number of Participants: ${unifiedFormData.totalNumberOfParticipants}`;
            }

            if (unifiedFormData.ageGroup) {
              eventInfo += ` | Age Group: ${unifiedFormData.ageGroup}`;
            }

            // Participation type is now optional - only include if provided
            if (unifiedFormData.participationType) {
              const participationType = unifiedFormData.participationType;
              eventInfo += ` | Participation Type: ${participationType.replace('-', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}`;
            }

            // Add individual participant details if more than 1 participant
            if (unifiedFormData.participants && unifiedFormData.participants.length > 0) {
              const participantDetails = unifiedFormData.participants
                .filter((participant) => participant.name?.trim() && participant.ageGroup) // Only include participants with both name and age group
                .map((participant, index: number) => {
                  return `P${index + 1}: ${participant.name} (${participant.ageGroup})`;
                })
                .join(', ');

              if (participantDetails) {
                eventInfo += ` | Participants: ${participantDetails}`;
              }
            }
          }

          return eventInfo;
        })
        .filter(Boolean)
        .join('; ');

      comment = participationEventDetails;
    } else {
      // If no participation events selected, set a default comment
      comment = 'General registration';
    }

    let payload;

    if (hasParticipationEvents) {
      // Use new payload structure for participation events
      payload = {
        contactInformation: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phoneNumber: formattedPhone,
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
        ticketType: 'In-person',
        familyMembers: [],
        promocode: '',
        registrationFormat: 'in_person',
        eventUuid: uuid,
        currency: 'usd',
        eventAddons: [],
        additionalInformation: {
          arrivalDate: '2025-07-22',
          arrivalTime: '00:00:00',
          departureDate: '2025-07-22',
          departureTime: '00:00:00',
        },
        comment: comment,
        paymentService: 'stripe',
      };
    } else {
      // Use original payload structure for general registration
      payload = {
        eventUuid: uuid,
        contactInformation: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phoneNumber: formattedPhone,
        },
        personalInformation: {
          city: formData.city,
        },
        comment: comment,
      };
    }

    try {
      console.log('Sending API request with payload:', payload);
      const response = await fetch('https://api.jkyog.org/api/event-registration/create-event-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      console.log('API response status:', response.status);

      if (response.ok) {
        setFeedback('Thank you! Your registration has been received!');
        setShowWhatsAppLink(true);
        setIsSubmitted(true);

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
      } else {
        const errorData = (await response.json()) as { message?: string; error?: string };
        const errorMessage = errorData.message || errorData.error || 'Registration failed. Please try again.';
        setFeedback(errorMessage);
        console.error('Registration API error:', errorData);
      }
    } catch (error) {
      console.error('Registration error:', error);
      setFeedback('Network error. Please check your connection and try again.');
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
      <div className="bg-primaryLight backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/20 shadow-2xl">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-marcellus font-bold text-black mb-4">Complete Your Payment</h3>
          <p className="text-black/80">Please enter your payment details to complete your registration.</p>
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
            email="poojaraghunath@gmail.com"
            firstName="Pooja"
            lastName="Raghunath"
            phoneNumber="+15085966841"
          />
        </Elements>

        {/* Back Button */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setClientSecret(null);
              setShowPaymentSummary(false);
            }}
            className="w-full bg-white/10 hover:bg-white/20 text-black font-bold py-3 px-6 rounded-2xl transition-all duration-300 border border-white/20"
          >
            Back to Registration
          </button>
        </div>
      </div>
    );
  };

  // Payment Summary Component
  const PaymentSummary = () => {
    const handleProceedToPayment = async () => {
      setIsSubmitting(true);
      setFeedback('Processing payment...');

      const formattedPhone = `${formData.countryCode}${formData.phone}`;

      // Build comment with main form data and specialized form data
      let comment = '';

      // Build detailed comment for participation events
      const participationEventDetails = formData.selectedEvents
        .map((eventId: string) => {
          const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
          if (!eventTicket) return null;

          let eventInfo = `Event: ${eventTicket.name}`;

          // Add price information only if price is greater than 0
          if (eventTicket.price > 0) {
            eventInfo += ` | Price: $${eventTicket.price}`;
          }

          // Add unified form data if available
          if (unifiedFormData) {
            if (unifiedFormData.participantOrGroupName) {
              eventInfo += ` | Participant/Group: ${unifiedFormData.participantOrGroupName}`;
            }

            if (unifiedFormData.totalNumberOfParticipants) {
              eventInfo += ` | Number of Participants: ${unifiedFormData.totalNumberOfParticipants}`;
            }

            if (unifiedFormData.ageGroup) {
              eventInfo += ` | Age Group: ${unifiedFormData.ageGroup}`;
            }

            // Participation type is now optional - only include if provided
            if (unifiedFormData.participationType) {
              const participationType = unifiedFormData.participationType;
              eventInfo += ` | Participation Type: ${participationType.replace('-', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase())}`;
            }

            // Add individual participant details if more than 1 participant
            if (unifiedFormData.participants && unifiedFormData.participants.length > 0) {
              const participantDetails = unifiedFormData.participants
                .filter((participant) => participant.name?.trim() && participant.ageGroup) // Only include participants with both name and age group
                .map((participant, index: number) => {
                  return `P${index + 1}: ${participant.name} (${participant.ageGroup})`;
                })
                .join(', ');

              if (participantDetails) {
                eventInfo += ` | Participants: ${participantDetails}`;
              }
            }
          }

          return eventInfo;
        })
        .filter(Boolean)
        .join('; ');

      comment = participationEventDetails;

      const payload = {
        contactInformation: {
          firstName: 'Pooja',
          lastName: 'Raghunath',
          email: 'poojaraghunath@gmail.com',
          phoneNumber: '+15085966841',
          consentToContact: true,
        },
        personalInformation: {
          country: 'United States',
          state: 'Tx',
          city: 'Allen-Frisco',
          zipCode: '75013',
          age: 40,
          gender: 'female',
        },
        saveForFutureUse: true,
        discoveryMethod: '',
        ticketType: 'In-person',
        familyMembers: [
          {
            firstName: 'Murali',
            lastName: 'Krishna',
            email: 'murali.krishna54@gmail.com',
            age: 44,
            gender: 'male',
            ticketType: 'In-person',
          },
        ],
        promocode: 'SUPERBIRD',
        registrationFormat: 'in_person',
        eventUuid: '502ac254-4107-4feb-90fc-f546aa0ad749',
        currency: 'usd',
        eventAddons: [],
        additionalInformation: {
          arrivalDate: '2025-07-22',
          arrivalTime: '00:00:00',
          departureDate: '2025-07-22',
          departureTime: '00:00:00',
        },
        comment: '',
        paymentService: 'stripe',
      };

      try {
        console.log('Creating payment intent with payload:', payload);
        const response = await fetch('https://api.jkyog.org/api/event-registration/create-event-registration', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          const data = await response.json();

          // Set client secret to show checkout form inline
          setClientSecret(data.clientSecret);
          setIsSubmitting(false);
        } else {
          const errorData = (await response.json()) as { message?: string; error?: string };
          const errorMessage = errorData.message || errorData.error || 'Payment setup failed. Please try again.';
          setFeedback(errorMessage);
          console.error('Payment setup API error:', errorData);
          setIsSubmitting(false);
        }
      } catch (error) {
        console.error('Payment setup error:', error);
        setFeedback('Network error. Please check your connection and try again.');
        setIsSubmitting(false);
      }
    };

    return (
      <div className="bg-primaryLight backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/20 shadow-2xl">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-marcellus font-bold text-black mb-4">Payment Summary</h3>
          <p className="text-black/80">Please review your registration details before proceeding to payment.</p>
        </div>

        {/* Registration Details */}
        <div className="space-y-6 mb-8">
          <div className="bg-white/8 rounded-2xl p-4 border border-white/20">
            <h4 className="text-black font-semibold mb-3 text-sm uppercase tracking-wide">Registration Details</h4>
            <div className="space-y-2 text-sm text-black/90">
              <div className="flex justify-between">
                <span>Name:</span>
                <span className="font-medium">
                  {formData.firstName} {formData.lastName}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Email:</span>
                <span className="font-medium">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span>Phone:</span>
                <span className="font-medium">
                  {formData.countryCode}
                  {formData.phone}
                </span>
              </div>
              <div className="flex justify-between">
                <span>City:</span>
                <span className="font-medium">{formData.city}</span>
              </div>
            </div>
          </div>

          {/* Selected Events */}
          <div className="bg-white/8 rounded-2xl p-4 border border-white/20">
            <h4 className="text-black font-semibold mb-3 text-sm uppercase tracking-wide">Selected Events</h4>
            <div className="space-y-3">
              {formData.selectedEvents.map((eventId) => {
                const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
                if (eventTicket) {
                  return (
                    <div key={eventId} className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                      <div>
                        <div className="font-medium text-black">{eventTicket.name}</div>
                        <div className="text-xs text-black/70">
                          Age: {eventTicket.minage}-{eventTicket.maxage}
                        </div>
                      </div>
                      <div className="font-bold text-black">${eventTicket.price.toFixed(2)}</div>
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>

          {/* Total */}
          <div className="bg-white/8 rounded-2xl p-4 border border-white/20">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-black">Total Amount</span>
              <span className="text-2xl font-bold text-black">${totalFees.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="button"
            onClick={() => setShowPaymentSummary(false)}
            className="flex-1 bg-white/10 hover:bg-white/20 text-black font-bold py-4 px-6 rounded-2xl transition-all duration-300 border border-white/20"
          >
            Back to Registration
          </button>
          <button
            type="button"
            onClick={handleProceedToPayment}
            disabled={isSubmitting}
            className={`flex-1 font-bold py-4 px-6 rounded-2xl transition-all duration-300 text-base shadow-lg ${
              isSubmitting
                ? 'bg-gray-500 cursor-not-allowed shadow-none'
                : 'bg-primaryDark hover:bg-primary text-white hover:scale-[1.02] hover:shadow-xl'
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center space-x-3">
                <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span>Processing...</span>
              </div>
            ) : (
              `Proceed to Payment - $${totalFees.toFixed(2)}`
            )}
          </button>
        </div>

        {/* Error Feedback */}
        {feedback && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-400/30 rounded-2xl">
            <p className="text-red-400 text-sm font-medium">{feedback}</p>
          </div>
        )}
      </div>
    );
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
    <section className="relative bg-primary px-6 py-16 md:px-8 md:py-24 lg:px-12" id="registration">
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
            <h4 className="text-sm font-bold text-black mb-3 uppercase tracking-wide">Event Registration Details</h4>
            <div className="space-y-2 text-xs text-black/80">
              <p>
                • <strong>Fancy Dress Competition:</strong> $10 registration fee with age group categories.
              </p>
              <p>
                • <strong>Kids Workshop:</strong> $10 registration fee for multiple participants.
              </p>
              <p>
                • <strong>Open Stage Performance:</strong> $50-$100 registration fee based on participation type.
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
                          Optional - Select One or More
                        </span>
                      </div>
                      <div className="space-y-2">
                        {participationEvents.map((event) => (
                          <div
                            key={event.id}
                            className={`relative transition-all duration-300 cursor-pointer p-3 rounded-2xl border hover:scale-[1.02] hover:shadow-lg ${
                              formData.selectedEvents.includes(event.id.toString())
                                ? 'bg-white/15 border-primaryDark/40 shadow-lg'
                                : 'bg-white/5 border-primaryDark/20 hover:border-white/30 hover:bg-white/8'
                            }`}
                            onClick={() => {
                              handleEventSelection(
                                event.id.toString(),
                                !formData.selectedEvents.includes(event.id.toString()),
                              );
                            }}
                          >
                            <div className="flex items-start space-x-3">
                              <div className="relative mt-0.5">
                                <input
                                  type="checkbox"
                                  id={event.id.toString()}
                                  checked={formData.selectedEvents.includes(event.id.toString())}
                                  onChange={(e) => handleEventSelection(event.id.toString(), e.target.checked)}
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
                                <div className="text-sm font-semibold text-black leading-tight mb-1">{event.name}</div>
                                <div className="text-xs text-black/70 flex items-center">
                                  <svg className="w-3 h-3 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                    />
                                  </svg>
                                  ${event.price} • Age: {event.minage}-{event.maxage}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Total Calculation */}
                  {totalFees > 0 && (
                    <div className="p-4 bg-white/8 rounded-2xl border border-white/20">
                      <h4 className="text-black font-semibold mb-3 text-sm uppercase tracking-wide">Fee Breakdown</h4>
                      <div className="space-y-2">
                        {formData.selectedEvents.map((eventId) => {
                          const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
                          if (eventTicket) {
                            return (
                              <div key={eventId} className="flex justify-between text-black/90 text-sm">
                                <span>{eventTicket.name}</span>
                                <span className="font-semibold">${eventTicket.price.toFixed(2)}</span>
                              </div>
                            );
                          }
                          return null;
                        })}
                        <div className="border-t border-white/20 pt-3 mt-3">
                          <div className="flex justify-between text-black font-bold text-lg">
                            <span>Total Amount</span>
                            <span>${totalFees.toFixed(2)}</span>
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

                  {/* Error Feedback */}
                  {feedback && !isSubmitted && (
                    <div className="p-4 bg-red-500/10 border border-red-400/30 rounded-2xl">
                      <p className="text-red-400 text-sm font-medium">{feedback}</p>
                    </div>
                  )}

                  {/* Submit Button - Desktop Only */}
                  <div className="hidden lg:block w-full">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full font-bold py-4 px-6 rounded-2xl transition-all duration-300 text-base shadow-lg ${
                        isSubmitting
                          ? 'bg-gray-500 cursor-not-allowed shadow-none'
                          : 'bg-primaryDark hover:bg-primary text-white hover:scale-[1.02] hover:shadow-xl'
                      }`}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center justify-center space-x-3">
                          <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                          <span>Submitting...</span>
                        </div>
                      ) : totalFees > 0 ? (
                        `Complete Registration `
                      ) : (
                        'Complete Registration'
                      )}
                    </button>
                  </div>

                  {/* Terms & Conditions */}
                  <div className="text-center pt-4">
                    <p className="text-xs text-black/60">
                      By registering, you acknowledge the{' '}
                      <a
                        href="https://www.radhakrishnatemple.net/terms-and-conditions"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-black/80 hover:text-black underline transition-colors duration-200"
                      >
                        Terms & Conditions
                      </a>
                    </p>
                  </div>
                </form>
              </div>
            )}

            {showPaymentSummary && !clientSecret && <PaymentSummary />}
            {clientSecret && <CheckoutFormComponent />}

            {isSubmitted && (
              /* Success Message Container */
              <div className="bg-white/8 backdrop-blur-sm rounded-3xl p-10 border border-white/20 shadow-2xl">
                <div className="flex flex-col items-center justify-center space-y-8">
                  {/* Success Icon */}
                  <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center border-2 border-white/20">
                    <svg className="w-12 h-12 text-black" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>

                  {/* Success Message */}
                  <div className="text-center">
                    <h3 className="text-3xl font-marcellus font-bold text-black mb-4">Registration Successful!</h3>
                    <p className="text-black/80 text-xl mb-8 leading-relaxed">{feedback}</p>
                  </div>

                  {/* Success Links */}
                  <div className="space-y-4 w-full max-w-md">
                    <a
                      href="https://rktdallas.live/open-stage"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full bg-white hover:bg-gray-100 text-primary font-bold px-8 py-4 rounded-2xl transition-all duration-300 text-center hover:scale-[1.02] shadow-lg hover:shadow-xl"
                    >
                      Open Stage
                    </a>
                    <a
                      href="https://rktdallas.live/kids-activities"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full bg-white hover:bg-gray-100 text-primary font-bold px-8 py-4 rounded-2xl transition-all duration-300 text-center hover:scale-[1.02] shadow-lg hover:shadow-xl"
                    >
                      Kids Activities
                    </a>
                    <a
                      href="https://rktdallas.live/fancy-dress"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full bg-white hover:bg-gray-100 text-primary font-bold px-8 py-4 rounded-2xl transition-all duration-300 text-center hover:scale-[1.02] shadow-lg hover:shadow-xl"
                    >
                      Fancy Dress
                    </a>
                  </div>

                  {/* WhatsApp Link */}
                  {showWhatsAppLink && (
                    <div className="text-center pt-4">
                      <a
                        href="https://rktdallas.live/JoinWhatsApp/RKTInspirations"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-3 bg-green-500 hover:bg-green-600 text-black font-bold px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-xl"
                      >
                        <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
                        <span>Join WhatsApp Group</span>
                      </a>
                    </div>
                  )}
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
                className={`w-full font-bold py-4 px-6 rounded-2xl transition-all duration-300 text-base shadow-lg ${
                  isSubmitting
                    ? 'bg-gray-500 cursor-not-allowed shadow-none'
                    : 'bg-primaryDark hover:bg-primary text-white hover:scale-[1.02] hover:shadow-xl'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <span>Submitting...</span>
                  </div>
                ) : totalFees > 0 ? (
                  `Complete Registration `
                ) : (
                  'Complete Registration'
                )}
              </button>
            </div>
          )}

          {/* Desktop Sidebar - Event Registration Details and Form */}
          <div className="hidden lg:flex flex-col space-y-4">
            {/* Event Registration Details - Desktop Only */}
            <div className="p-4 bg-white/8 rounded-2xl border border-white/20">
              <h4 className="text-sm font-bold text-black mb-3 uppercase tracking-wide">Event Registration Details</h4>
              <div className="space-y-2 text-xs text-black/80">
                <p>
                  • <strong>Fancy Dress Competition:</strong> $10 registration fee with age group categories.
                </p>
                <p>
                  • <strong>Kids Workshop:</strong> $10 registration fee for multiple participants.
                </p>
                <p>
                  • <strong>Open Stage Performance:</strong> $50-$100 registration fee based on participation type.
                </p>
                <p className="text-yellow-300 font-medium">Note: You can select multiple participation events.</p>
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
    </section>
  );
};

export default RegistrationForm;
