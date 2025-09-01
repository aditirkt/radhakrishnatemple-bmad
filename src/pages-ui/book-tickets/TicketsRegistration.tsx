'use client';

import React, { useState, useEffect } from 'react';

import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

import { CheckoutForm } from '../payment-summary/checkout-form';

import { useUserStore } from './../../zustand/user-store';

import { validateName, validateEmail, validatePhone, validateCity } from './utils/validation';
import {
  EventTicket,
  EventAddon,
  SelectedBaseTicket,
  SelectedAddon,
  FamilyMember,
  PrimaryRegistrant,
  ValidationErrors,
} from './types';
import { getTicketType, validateDatesForTicket, TEN_DAY_START_DATE, TEN_DAY_END_DATE } from './utils/date-logic';

import PaymentSummary from './components/PaymentSummary';

import RegistrationFormView from './components/RegistrationFormView';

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

const RegistrationForm = () => {
  const { accountDetails } = useUserStore();
  const store_phone_number = accountDetails.phoneNumber?.replace(/^\+?1/, '') || '';

  // Handle base ticket selection
  const handleBaseTicketSelection = (ticketId: number) => {
    const ticket = baseTickets.find((t) => t.id === ticketId);
    if (ticket) {
      // If clicking on already selected ticket, deselect it
      if (selectedBaseTicket?.ticketId === ticketId) {
        setSelectedBaseTicket(null);
        // Clear the corresponding addon
        setSelectedAddons((prev) =>
          prev.filter((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            return addonData && addonData.title.toLowerCase() !== ticket.name.toLowerCase();
          }),
        );

        // Auto-manage family members after clearing tickets
        setTimeout(() => {
          manageFamilyMembersBasedOnTickets();
        }, 100);
        return;
      }

      // Clear any existing addons of the same type
      setSelectedAddons((prev) =>
        prev.filter((addon) => {
          const addonData = addons.find((a) => a.id === addon.addonId);
          return addonData && addonData.title.toLowerCase() !== ticket.name.toLowerCase();
        }),
      );

      // Add the selected ticket type to addons with quantity 1
      const addonData = addons.find((a) => a.title.toLowerCase() === ticket.name.toLowerCase());
      if (addonData) {
        setSelectedAddons((prev) => [
          ...prev,
          {
            addonId: addonData.id,
            addonTitle: addonData.title,
            price: parseFloat(addonData.usdPrice),
            quantity: 1,
            totalPrice: parseFloat(addonData.usdPrice),
          },
        ]);
      }

      const ticketType = getTicketType(ticket.name);

      setSelectedBaseTicket({
        ticketId: ticket.id,
        ticketName: ticket.name,
        price: ticket.price,
        quantity: 1,
        totalPrice: ticket.price,
        ticketType: ticketType,
      });

      // Auto-set dates for 10-day passes
      if (ticketType === 'all-10-day-adult' || ticketType === 'all-10-day-kids') {
        handleDateChange('startDate', TEN_DAY_START_DATE);
        handleDateChange('endDate', TEN_DAY_END_DATE);
      }

      // Check if this is a family pass and immediately create family members
      if (ticket.name.toLowerCase().includes('family')) {
        // For family passes, ensure they're added to selectedAddons for proper detection
        const addonData = addons.find((a) => a.title.toLowerCase() === ticket.name.toLowerCase());
        if (addonData) {
          setSelectedAddons((prev) => [
            ...prev,
            {
              addonId: addonData.id,
              addonTitle: addonData.title,
              price: parseFloat(addonData.usdPrice),
              quantity: 1,
              totalPrice: parseFloat(addonData.usdPrice),
            },
          ]);
        }

        // Immediately create 3 family members for family pass
        const newMembers: FamilyMember[] = [];
        for (let i = 0; i < 3; i++) {
          newMembers.push({
            id: `family-${Date.now()}-${i}`,
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            countryCode: '+1',
          });
        }
        setFamilyMembers(newMembers);
      } else {
        // Auto-manage family members for other ticket types
        setTimeout(() => {
          manageFamilyMembersBasedOnTickets();
        }, 100);
      }
    }
  };

  // Calculate total price
  const getTotalPrice = () => {
    return selectedAddons.reduce((total, selectedAddon) => {
      const addon = addons.find((a) => a.id === selectedAddon.addonId);
      if (addon) {
        return total + parseFloat(addon.usdPrice) * selectedAddon.quantity;
      }
      return total;
    }, 0);
  };

  // Ticket state
  const [baseTickets, setBaseTickets] = useState<EventTicket[]>([]);
  const [addons, setAddons] = useState<EventAddon[]>([]);
  const [selectedBaseTicket, setSelectedBaseTicket] = useState<SelectedBaseTicket | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([]);
  const [isLoadingTickets, setIsLoadingTickets] = useState(true);
  const [ticketError, setTicketError] = useState('');

  // Initialize primary registrant
  const [primaryRegistrant, setPrimaryRegistrant] = useState<PrimaryRegistrant>({
    id: 'primary',
    firstName: accountDetails.firstName || '',
    lastName: accountDetails.lastName || '',
    email: accountDetails.email || '',
    phone: store_phone_number || '',
    city: accountDetails.city || '',
    countryCode: '+1',
    joinWhatsApp: true,
    startDate: '',
    endDate: '',
    selectedDates: [],
  });

  // Family members state
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);

  const [feedback, setFeedback] = useState('');
  const [showWhatsAppLink, setShowWhatsAppLink] = useState(false);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Payment-related state
  const [showPaymentSummary, setShowPaymentSummary] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);

  useEffect(() => {
    if (accountDetails) {
      const phoneWithoutCountryCode = accountDetails.phoneNumber?.replace(/^\+?1/, '') || '';

      setPrimaryRegistrant({
        id: 'primary',
        firstName: accountDetails.firstName || '',
        lastName: accountDetails.lastName || '',
        email: accountDetails.email || '',
        phone: phoneWithoutCountryCode,
        city: accountDetails.city || '',
        countryCode: '+1',
        joinWhatsApp: true,
        startDate: '',
        endDate: '',
        selectedDates: [],
      });
    }
  }, [accountDetails]);

  // Fetch available base tickets and addons on component mount
  useEffect(() => {
    const fetchTicketsAndAddons = async () => {
      try {
        setIsLoadingTickets(true);
        setTicketError('');

        // Fetch base tickets
        const baseTicketsResponse = await fetch(
          'https://api.jkyog.org/api/event-ticket/get-event-tickets/44ec9e22-7ea5-4ba7-a7da-9203c6e33fc6?currency=usd',
        );

        if (!baseTicketsResponse.ok) {
          throw new Error(`Failed to fetch base tickets: ${baseTicketsResponse.status}`);
        }

        const baseTicketsData: EventTicket[] = await baseTicketsResponse.json();
        setBaseTickets(baseTicketsData);

        // Fetch addons
        const addonsResponse = await fetch(
          'https://api.jkyog.org/api/event-addon/get-event-addons/44ec9e22-7ea5-4ba7-a7da-9203c6e33fc6',
        );

        if (!addonsResponse.ok) {
          throw new Error(`Failed to fetch addons: ${addonsResponse.status}`);
        }

        const addonsData: EventAddon[] = await addonsResponse.json();
        setAddons(addonsData);
      } catch (error) {
        console.error('Error fetching tickets and addons:', error);
        setTicketError('Failed to load tickets. Please try again later.');
      } finally {
        setIsLoadingTickets(false);
      }
    };

    void fetchTicketsAndAddons();
  }, []);

  // Handle ticket quantity changes
  const handleTicketChange = (ticketId: number, quantity: number) => {
    setSelectedAddons((prev) => {
      const existing = prev.find((t) => t.addonId === ticketId);
      const ticket = addons.find((t) => t.id === ticketId);

      if (!ticket) return prev;

      if (quantity === 0) {
        // If this was a main ticket type and we're removing it, also deselect the base ticket
        if (selectedBaseTicket && ticket.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase()) {
          setSelectedBaseTicket(null);
        }
        return prev.filter((t) => t.addonId !== ticketId);
      } else {
        // Auto-select base ticket if no base ticket is selected and this is a main ticket type
        if (!selectedBaseTicket && quantity > 0) {
          const matchingBaseTicket = baseTickets.find((bt) => bt.name.toLowerCase() === ticket.title.toLowerCase());

          if (matchingBaseTicket) {
            setSelectedBaseTicket({
              ticketId: matchingBaseTicket.id,
              ticketName: matchingBaseTicket.name,
              price: matchingBaseTicket.price,
              quantity: 1,
              totalPrice: matchingBaseTicket.price,
              ticketType: getTicketType(matchingBaseTicket.name),
            });
          }
        }

        if (existing) {
          return prev.map((t) =>
            t.addonId === ticketId ? { ...t, quantity, totalPrice: parseFloat(ticket.usdPrice) * quantity } : t,
          );
        } else {
          return [
            ...prev,
            {
              addonId: ticketId,
              addonTitle: ticket.title,
              price: parseFloat(ticket.usdPrice),
              quantity,
              totalPrice: parseFloat(ticket.usdPrice) * quantity,
            },
          ];
        }
      }
    });

    // Check if this is a family pass and immediately create family members
    const ticket = addons.find((t) => t.id === ticketId);
    if (ticket && quantity > 0 && ticket.title.toLowerCase().includes('family')) {
      // Immediately create 3 family members for family pass
      const newMembers: FamilyMember[] = [];
      for (let i = 0; i < 3; i++) {
        newMembers.push({
          id: `family-${Date.now()}-${i}`,
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          countryCode: '+1',
        });
      }
      setFamilyMembers(newMembers);
    } else {
      // Auto-manage family members based on ticket quantities for other ticket types
      setTimeout(() => {
        manageFamilyMembersBasedOnTickets();
      }, 100);
    }
  };

  const handlePrimaryChange = (id: string, field: string, value: string | boolean) => {
    setPrimaryRegistrant((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Real-time validation
    if (typeof value === 'string') {
      let validationResult: { isValid: boolean; message: string } | null = null;

      switch (field) {
        case 'firstName':
        case 'lastName':
          validationResult = validateName(value);
          break;
        case 'email':
          validationResult = validateEmail(value);
          break;
        case 'phone':
          validationResult = validatePhone(value, primaryRegistrant.countryCode);
          break;
        case 'city':
          validationResult = validateCity(value);
          break;
        case 'startDate':
          // Start date is optional, but if provided, validate it's before end date
          if (value && primaryRegistrant.endDate && value >= primaryRegistrant.endDate) {
            validationResult = { isValid: false, message: 'Start date must be before end date' };
          } else {
            validationResult = { isValid: true, message: '' };
          }
          break;
        case 'endDate':
          // End date is optional, but if provided, validate it's after start date
          if (value && primaryRegistrant.endDate && value <= primaryRegistrant.startDate) {
            validationResult = { isValid: false, message: 'End date must be after start date' };
          } else {
            validationResult = { isValid: true, message: '' };
          }
          break;
      }

      if (validationResult && !validationResult.isValid) {
        setValidationErrors((prev) => ({
          ...prev,
          primary: {
            ...prev.primary,
            [field]: validationResult!.message,
          },
        }));
      } else {
        setValidationErrors((prev) => ({
          ...prev,
          primary: {
            ...prev.primary,
            [field]: undefined,
          },
        }));
      }
    }
  };

  // Handle date changes
  const handleDateChange = (field: string, value: string | string[]) => {
    if (field === 'selectedDates') {
      setPrimaryRegistrant((prev) => ({
        ...prev,
        selectedDates: value as string[],
      }));
    } else {
      setPrimaryRegistrant((prev) => ({
        ...prev,
        [field]: value as string,
      }));
    }

    // Clear validation errors for the changed field
    setValidationErrors((prev) => ({
      ...prev,
      primary: {
        ...prev.primary,
        [field]: undefined,
      },
    }));
  };

  const handleFamilyMemberChange = (id: string, field: string, value: string | boolean) => {
    setFamilyMembers((prev) => prev.map((member) => (member.id === id ? { ...member, [field]: value } : member)));

    // Real-time validation for family members
    if (typeof value === 'string') {
      const member = familyMembers.find((m) => m.id === id);
      if (!member) return;

      let validationResult: { isValid: boolean; message: string } | null = null;

      switch (field) {
        case 'firstName':
        case 'lastName':
          validationResult = validateName(value);
          break;
        case 'email':
          validationResult = validateEmail(value);
          break;
        case 'phone':
          if (value.trim()) {
            validationResult = validatePhone(value, member.countryCode);
          }
          break;
      }

      if (validationResult && !validationResult.isValid) {
        setValidationErrors((prev) => ({
          ...prev,
          family: {
            ...prev.family,
            [id]: {
              ...prev.family?.[id],
              [field]: validationResult!.message,
            },
          },
        }));
      } else {
        setValidationErrors((prev) => ({
          ...prev,
          family: {
            ...prev.family,
            [id]: {
              ...prev.family?.[id],
              [field]: undefined,
            },
          },
        }));
      }
    }
  };

  const addFamilyMember = () => {
    if (familyMembers.length >= 10) {
      alert('Maximum 10 family members allowed');
      return;
    }

    // Special check for family tickets - limit to 3 members
    if (hasFamilyTicket() && familyMembers.length >= 3) {
      alert('Family pass allows maximum 3 family members (4 people total including primary registrant).');
      return;
    }

    // Check if adding another member would exceed the ticket count
    const currentTicketCount = getRequiredFamilyMemberCount();
    if (familyMembers.length >= currentTicketCount) {
      alert(
        `Cannot add more family members. You have ${currentTicketCount} tickets selected, which requires ${currentTicketCount} family member forms.`,
      );
      return;
    }

    const newMember: FamilyMember = {
      id: `family-${Date.now()}`,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      countryCode: '+1',
    };

    setFamilyMembers((prev) => [...prev, newMember]);
  };

  // Helper function to check if a family pass is selected
  const hasFamilyTicket = React.useCallback(() => {
    // Check if base ticket is a family pass
    if (selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family')) {
      return true;
    }

    // Check if any addon is a family pass
    const result = selectedAddons.some((addon) => {
      const ticket = addons.find((t) => t.id === addon.addonId);
      return ticket && ticket.title.toLowerCase().includes('family');
    });
    return result;
  }, [selectedAddons, addons, selectedBaseTicket]);

  // Function to ensure family members are created for family passes
  const ensureFamilyMembersForFamilyPass = React.useCallback(() => {
    if (hasFamilyTicket() && familyMembers.length !== 3) {
      setFamilyMembers((prev) => {
        if (prev.length === 3) return prev; // Already have 3 members
        const newMembers: FamilyMember[] = [];
        for (let i = 0; i < 3; i++) {
          newMembers.push({
            id: `family-${Date.now()}-${i}`,
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            countryCode: '+1',
          });
        }
        return newMembers;
      });
    }
  }, [hasFamilyTicket, familyMembers.length, selectedAddons]);

  // Helper function to calculate required family member count
  const getRequiredFamilyMemberCount = () => {
    // Check if base ticket is a family pass
    if (selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family')) {
      return 3;
    }

    // Check if family ticket is selected in addons
    const hasFamilyTicketSelected = selectedAddons.some((addon) => {
      const ticket = addons.find((t) => t.id === addon.addonId);
      return ticket && ticket.title.toLowerCase().includes('family');
    });

    // For family tickets, always require 3 family members
    if (hasFamilyTicketSelected) {
      return 3;
    }

    let totalTicketsNeeded = 0;

    // Count total tickets needed (excluding the primary registrant)
    for (const addon of selectedAddons) {
      const ticket = addons.find((t) => t.id === addon.addonId);
      if (ticket) {
        // Check if this is an adult or kids ticket
        const isAdultTicket =
          ticket.title.toLowerCase().includes('adult') ||
          ticket.title.toLowerCase().includes('pass') ||
          ticket.title.toLowerCase().includes('10-day') ||
          ticket.title.toLowerCase().includes('all 10 day');
        const isKidsTicket =
          ticket.title.toLowerCase().includes('kids') || ticket.title.toLowerCase().includes('child');

        if (isAdultTicket || isKidsTicket) {
          totalTicketsNeeded += addon.quantity;
        }
      }
    }

    // Remove 1 from total if primary registrant is counted in the tickets
    if (selectedBaseTicket) {
      totalTicketsNeeded = Math.max(0, totalTicketsNeeded - 1);
    }

    return totalTicketsNeeded;
  };

  const removeFamilyMember = (id: string) => {
    // Check if this is a family pass ticket
    const hasFamilyTicketSelected = hasFamilyTicket();

    // For family passes, don't allow removing members if we're at the minimum required
    if (hasFamilyTicketSelected && familyMembers.length <= 3) {
      alert('Family pass requires exactly 3 family members (4 people total including primary registrant).');
      return;
    }

    const updatedMembers = familyMembers.filter((member) => member.id !== id);
    setFamilyMembers(updatedMembers);

    // Clear validation errors for removed member
    if (validationErrors.family?.[id]) {
      setValidationErrors((prev) => ({
        ...prev,
        family: {
          ...prev.family,
          [id]: undefined,
        },
      }));
    }
  };

  // Function to automatically manage family members based on ticket quantities
  const manageFamilyMembersBasedOnTickets = React.useCallback(() => {
    const totalTicketsNeeded = getRequiredFamilyMemberCount();

    // Special handling for family tickets - ensure exactly 3 members
    if (hasFamilyTicket()) {
      // Always create exactly 3 members for family passes, regardless of current count
      const newMembers: FamilyMember[] = [];
      for (let i = 0; i < 3; i++) {
        newMembers.push({
          id: `family-${Date.now()}-${i}`,
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          countryCode: '+1',
        });
      }
      setFamilyMembers(newMembers);
      return; // Exit early for family tickets
    }

    // Regular handling for other ticket types
    if (totalTicketsNeeded > familyMembers.length) {
      // Add more family members
      const membersToAdd = totalTicketsNeeded - familyMembers.length;
      const newMembers: FamilyMember[] = [];
      for (let i = 0; i < membersToAdd; i++) {
        if (familyMembers.length + newMembers.length < 10) {
          // Respect the 10 member limit
          newMembers.push({
            id: `family-${Date.now()}-${i}`,
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            countryCode: '+1',
          });
        }
      }
      if (newMembers.length > 0) {
        setFamilyMembers((prev) => [...prev, ...newMembers]);
      }
    } else if (totalTicketsNeeded < familyMembers.length) {
      // Remove excess family members
      const membersToRemove = familyMembers.length - totalTicketsNeeded;
      const updatedMembers = familyMembers.slice(0, -membersToRemove);
      setFamilyMembers(updatedMembers);
    }
  }, [selectedAddons, selectedBaseTicket, familyMembers.length, addons, hasFamilyTicket]);

  // Auto-manage family members when selectedAddons changes
  useEffect(() => {
    if (selectedAddons.length > 0 || selectedBaseTicket) {
      // Check if family ticket is selected
      const hasFamilyTicketSelected = selectedAddons.some((addon) => {
        const ticket = addons.find((t) => t.id === addon.addonId);
        return ticket && ticket.title.toLowerCase().includes('family');
      });

      if (hasFamilyTicketSelected) {
        // For family tickets, ensure exactly 3 members
        if (familyMembers.length !== 3) {
          const newMembers: FamilyMember[] = [];
          for (let i = 0; i < 3; i++) {
            newMembers.push({
              id: `family-${Date.now()}-${i}`,
              firstName: '',
              lastName: '',
              email: '',
              phone: '',
              countryCode: '+1',
            });
          }
          setFamilyMembers(newMembers);
        }
      } else {
        // For other ticket types, use the existing logic
        const totalTicketsNeeded = getRequiredFamilyMemberCount();

        if (totalTicketsNeeded > familyMembers.length) {
          // Add more family members
          const membersToAdd = totalTicketsNeeded - familyMembers.length;
          const newMembers: FamilyMember[] = [];
          for (let i = 0; i < membersToAdd; i++) {
            if (familyMembers.length + newMembers.length < 10) {
              newMembers.push({
                id: `family-${Date.now()}-${i}`,
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                countryCode: '+1',
              });
            }
          }
          if (newMembers.length > 0) {
            setFamilyMembers((prev) => [...prev, ...newMembers]);
          }
        } else if (totalTicketsNeeded < familyMembers.length) {
          // Remove excess family members
          const membersToRemove = familyMembers.length - totalTicketsNeeded;
          const updatedMembers = familyMembers.slice(0, -membersToRemove);
          setFamilyMembers(updatedMembers);
        }
      }
    }
  }, [selectedAddons, selectedBaseTicket, addons]); // Removed familyMembers.length to prevent infinite loops

  // Backup effect to ensure family members are created for family passes
  useEffect(() => {
    ensureFamilyMembersForFamilyPass();
  }, [selectedAddons]); // Only depend on selectedAddons to avoid infinite loops

  // Immediate effect to create family members when family pass is detected
  useEffect(() => {
    if (hasFamilyTicket() && familyMembers.length === 0) {
      const newMembers: FamilyMember[] = [];
      for (let i = 0; i < 3; i++) {
        newMembers.push({
          id: `family-${Date.now()}-${i}`,
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          countryCode: '+1',
        });
      }
      setFamilyMembers(newMembers);
    }
  }, [selectedAddons, familyMembers.length]);

  // Validate form before submission
  const validateForm = () => {
    // Check if no tickets are selected (normal registration)
    const noTicketsSelected = !selectedBaseTicket && selectedAddons.length === 0;

    if (noTicketsSelected) {
      // For normal registration, only validate basic form fields
      if (
        !primaryRegistrant.firstName ||
        !primaryRegistrant.lastName ||
        !primaryRegistrant.email ||
        !primaryRegistrant.phone ||
        !primaryRegistrant.city
      ) {
        setFeedback('Please fill in all required fields (First Name, Last Name, Email, Phone, City).');
        return false;
      }
      return true;
    }

    // For ticket registration, validate ticket selection
    if (!selectedBaseTicket) {
      setFeedback('Please select a base ticket type (Kids or Adult) before submitting.');
      return false;
    }

    // Check if there are any addons selected (including the base ticket addon)
    const hasSelectedAddons = selectedAddons.length > 0;
    if (!hasSelectedAddons) {
      setFeedback('Please select at least one ticket before submitting.');
      return false;
    }

    // Validate dates based on ticket types
    if (selectedBaseTicket) {
      // Check if Garba Workshop is also selected
      const hasGarbaWorkshop =
        selectedAddons.some((addon) => {
          const addonData = addons.find((a) => a.id === addon.addonId);
          return (
            addonData &&
            addonData.title.toLowerCase().includes('garba') &&
            addonData.title.toLowerCase().includes('workshop')
          );
        }) || selectedBaseTicket.ticketType === 'garba-workshop';

      // Check if main event tickets are selected
      const hasMainEventTickets =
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
        });

      // Validate main event dates
      if (hasMainEventTickets) {
        // Determine which ticket type to validate against
        let mainTicketType = selectedBaseTicket.ticketType;
        if (selectedBaseTicket.ticketType === 'garba-workshop') {
          // Find the main event ticket type from addons
          const mainEventAddon = selectedAddons.find((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            return (
              addonData &&
              (addonData.title.toLowerCase().includes('adult') ||
                addonData.title.toLowerCase().includes('kids') ||
                addonData.title.toLowerCase().includes('family') ||
                addonData.title.toLowerCase().includes('10-day') ||
                addonData.title.toLowerCase().includes('all 10 day'))
            );
          });
          if (mainEventAddon) {
            const addonData = addons.find((a) => a.id === mainEventAddon.addonId);
            if (addonData) {
              mainTicketType = getTicketType(addonData.title);
            }
          }
        }

        const mainEventValidation = validateDatesForTicket(
          mainTicketType,
          primaryRegistrant.startDate,
          primaryRegistrant.endDate,
          [], // No selected dates for main event
        );

        if (!mainEventValidation.isValid) {
          setFeedback(mainEventValidation.message);
          return false;
        }
      }

      // Validate workshop dates if workshop is selected
      if (hasGarbaWorkshop || selectedBaseTicket.ticketType === 'garba-workshop') {
        const workshopValidation = validateDatesForTicket(
          'garba-workshop',
          '', // No start/end date for workshop
          '', // No start/end date for workshop
          primaryRegistrant.selectedDates,
        );

        if (!workshopValidation.isValid) {
          setFeedback(workshopValidation.message);
          return false;
        }
      }
    }

    const hasPaidAddons = selectedAddons.some((addon) => {
      const addonData = addons.find((a) => a.id === addon.addonId);
      const isPaid = addonData && parseFloat(addonData.usdPrice) > 0;
      return isPaid;
    });

    if (hasPaidAddons) {
      setShowPaymentSummary(true);
      return false;
    }

    return true;
  };

  const submitRegistration = async () => {
    if (!validateForm()) {
      setFeedback('Please fix the validation errors before submitting.');
      return;
    }

    // Check if no tickets are selected
    const noTicketsSelected = !selectedBaseTicket && selectedAddons.length === 0;

    // Check if there are paid tickets (only when tickets are actually selected)
    const hasPaidTickets = !noTicketsSelected && selectedAddons.some((ticket) => ticket.price > 0);

    if (hasPaidTickets) {
      setShowPaymentSummary(true);
      return;
    }

    setIsSubmitting(true);
    setFeedback('Submitting...');
    setShowWhatsAppLink(false);

    if (primaryRegistrant.joinWhatsApp) {
      window.open('https://rktdallas.live/JoinWhatsApp/RKTInspirations', '_blank');
    }

    try {
      await createTicketRegistration(false);

      setFeedback('Thank you! Your submission has been received!');
      setShowWhatsAppLink(true);
      setIsSubmitted(true);

      void callSignupsAPI();

      // Reset form
      setPrimaryRegistrant({
        id: 'primary',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        city: '',
        countryCode: '+1',
        joinWhatsApp: true,
        startDate: '',
        endDate: '',
        selectedDates: [],
      });

      setFamilyMembers([]);
      setValidationErrors({});
      setSelectedAddons([]);
    } catch (error) {
      console.error('Registration error:', error);
      setFeedback(
        error instanceof Error ? error.message : 'Network error. Please check your connection and try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await submitRegistration();
  };

  // Create ticket registration function
  const createTicketRegistration = async (isForPayment: boolean = false) => {
    const formattedPhone = `${primaryRegistrant.countryCode}${primaryRegistrant.phone}`;

    // Check if no tickets are selected
    const noTicketsSelected = !selectedBaseTicket && selectedAddons.length === 0;

    let payload;

    if (noTicketsSelected) {
      // Normal registration payload when no tickets are selected
      payload = {
        eventUuid: '44ec9e22-7ea5-4ba7-a7da-9203c6e33fc6',
        contactInformation: {
          firstName: primaryRegistrant.firstName,
          lastName: primaryRegistrant.lastName,
          email: primaryRegistrant.email.toLowerCase(),
          phoneNumber: formattedPhone,
          city: primaryRegistrant.city,
        },
        personalInformation: {
          city: primaryRegistrant.city,
        },
        saveForFutureUse: true,
        familyMembers: familyMembers.map((member) => ({
          firstName: member.firstName,
          lastName: member.lastName,
          email: member.email.toLowerCase(),
          phoneNumber: member.phone ? `${member.countryCode}${member.phone}` : '',
          city: primaryRegistrant.city,
        })),
      };
    } else {
      // Ticket registration payload when tickets are selected
      payload = {
        eventUuid: '44ec9e22-7ea5-4ba7-a7da-9203c6e33fc6',
        registrationFormat: 'in_person',
        currency: 'usd',
        promocode: '',
        contactInformation: {
          firstName: primaryRegistrant.firstName,
          lastName: primaryRegistrant.lastName,
          email: primaryRegistrant.email.toLowerCase(),
          phoneNumber: formattedPhone,
          consentToContact: true,
        },
        personalInformation: {
          country: 'United States',
          state: 'Texas',
          city: primaryRegistrant.city,
          zipCode: '75002',
          age: 29,
          gender: 'female',
        },
        saveForFutureUse: true,
        discoveryMethod: '',
        additionalInformation: {
          arrivalDate: primaryRegistrant.startDate || new Date().toISOString().split('T')[0],
          arrivalTime: '00:00:00',
          departureDate: primaryRegistrant.endDate || new Date().toISOString().split('T')[0],
          departureTime: '00:00:00',
        },
        comment: '',
        ticketType: selectedBaseTicket ? selectedBaseTicket.ticketName.toLowerCase() : '',
        familyMembers: familyMembers.map((member) => ({
          firstName: member.firstName,
          lastName: member.lastName,
          email: member.email.toLowerCase(),
          age: 30,
          gender: 'male',
          ticketType: selectedBaseTicket ? selectedBaseTicket.ticketName.toLowerCase() : '',
        })),
        eventAddons: (() => {
          const addonItems: Array<{
            eventAddonId: number;
            quantity: number;
            usdPrice: number;
          }> = [];

          if (selectedBaseTicket) {
            const matchingAddon = addons.find(
              (a) => a.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase(),
            );
            if (matchingAddon) {
              const totalQuantity = selectedAddons.find((addon) => addon.addonId === matchingAddon.id)?.quantity || 1;

              addonItems.push({
                eventAddonId: matchingAddon.id,
                quantity: totalQuantity,
                usdPrice: parseFloat(matchingAddon.usdPrice),
              });
            }
          }

          selectedAddons.forEach((selectedTicket) => {
            const ticket = addons.find((t) => t.id === selectedTicket.addonId);
            if (ticket && selectedBaseTicket) {
              if (ticket.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase()) {
                return;
              }
            }

            if (ticket) {
              addonItems.push({
                eventAddonId: selectedTicket.addonId,
                quantity: selectedTicket.quantity,
                usdPrice: parseFloat(ticket.usdPrice),
              });
            }
          });

          return addonItems;
        })(),
        subevents: (() => {
          const subeventItems: Array<{
            id: number;
            name: string;
            startDate: string;
            endDate: string;
            description: string;
          }> = [];

          // Add base ticket as a subevent
          if (selectedBaseTicket) {
            const matchingAddon = addons.find(
              (a) => a.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase(),
            );
            if (matchingAddon) {
              subeventItems.push({
                id: matchingAddon.id,
                name: `${selectedBaseTicket.ticketName} Ticket`,
                startDate: primaryRegistrant.startDate
                  ? new Date(primaryRegistrant.startDate).toISOString()
                  : new Date().toISOString(),
                endDate: primaryRegistrant.endDate
                  ? new Date(primaryRegistrant.endDate).toISOString()
                  : new Date().toISOString(),
                description: `Registration for ${selectedBaseTicket.ticketName.toLowerCase()} ticket`,
              });
            }
          }

          // Add other addons as subevents
          selectedAddons.forEach((selectedTicket) => {
            const ticket = addons.find((t) => t.id === selectedTicket.addonId);
            if (ticket && selectedBaseTicket) {
              if (ticket.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase()) {
                return; // Skip if this is the main ticket type
              }
            }

            if (ticket) {
              subeventItems.push({
                id: ticket.id,
                name: ticket.title,
                startDate: primaryRegistrant.startDate
                  ? new Date(primaryRegistrant.startDate).toISOString()
                  : new Date().toISOString(),
                endDate: primaryRegistrant.endDate
                  ? new Date(primaryRegistrant.endDate).toISOString()
                  : new Date().toISOString(),
                description: `Registration for ${ticket.title} - Quantity: ${selectedTicket.quantity}`,
              });
            }
          });

          return subeventItems;
        })(),
        paymentService: isForPayment ? 'stripe' : undefined,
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

    const responseText = await response.text();

    if (responseText.trim() === '') {
      return { success: true };
    }

    try {
      const parsedResponse = JSON.parse(responseText) as {
        success?: boolean;
        clientSecret?: string;
        totalAmount?: number;
        discount?: number;
        discountAmount?: number;
        promocode?: string;
        currency?: string;
      };

      return parsedResponse;
    } catch (parseError) {
      console.error('Failed to parse JSON response:', parseError);
      if (!isForPayment) {
        return { success: true };
      }
      throw new Error('Invalid response format from server');
    }
  };

  // Payment flow functions
  const handleProceedToPayment = async () => {
    setIsSubmitting(true);
    setFeedback('Processing payment...');

    try {
      const data = await createTicketRegistration(true);

      setClientSecret(data.clientSecret as string);
      setShowCheckout(true);
      setShowPaymentSummary(false);

      setIsSubmitting(false);
    } catch (error) {
      console.error('Payment setup error:', error);
      setFeedback(error instanceof Error ? error.message : 'Technical error. Please try again later.');
      setIsSubmitting(false);
    }
  };

  const handlePaymentSuccess = () => {
    setPaymentSuccess(true);
    setShowCheckout(false);
    setShowPaymentSummary(false);
    setClientSecret(null);
    setFeedback(
      'Thank you! Your payment has been processed successfully and your registration is complete! A confirmation email has been sent to your email address.',
    );
    setShowWhatsAppLink(true);
    setIsSubmitted(true);

    void callSignupsAPI();

    // Reset form data
    setPrimaryRegistrant({
      id: 'primary',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      city: '',
      countryCode: '+1',
      joinWhatsApp: true,
      startDate: '',
      endDate: '',
      selectedDates: [],
    });
    setFamilyMembers([]);
    setSelectedAddons([]);
    setValidationErrors({});
  };

  // Function to call the signups API
  const callSignupsAPI = async () => {
    try {
      const signupsPayload = {
        contactDetails: {
          firstName: primaryRegistrant.firstName,
          lastName: primaryRegistrant.lastName,
          phoneNumber: `${primaryRegistrant.countryCode}${primaryRegistrant.phone}`,
          email: primaryRegistrant.email,
        },
        comment: `Addon Registration - ${selectedAddons.map((ticket) => `${ticket.addonTitle} x${ticket.quantity}`).join(', ')}`,
        selectedSignupsOpportunities: selectedAddons.map((ticket) => ({
          id: ticket.addonId,
          title: ticket.addonTitle,
          quantity: ticket.quantity,
        })),
        slug: 'ticket-registration',
      };

      const response = await fetch('https://api.jkyog.org/api/signups', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(signupsPayload),
      });

      if (!response.ok) {
        console.warn('Signups API call failed:', response.status, response.statusText);
      }
    } catch (error) {
      console.warn('Error calling signups API:', error);
    }
  };

  const handleBackToForm = () => {
    setShowPaymentSummary(false);
    setShowCheckout(false);
    setClientSecret(null);
  };

  return (
    <section className="rounded-b-3xl bg-primaryDark py-12 shadow-xl" id="register">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 py-8">
        <h1 className="mb-10 text-center text-5xl font-bold font-marcellus text-white md:text-6xl">Register Now</h1>

        {isSubmitted ? (
          // Success View
          <div className="w-full max-w-2xl mx-auto text-center">
            <div className="bg-white/10 rounded-lg p-6 border border-white/20">
              <div className="mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  {paymentSuccess ? 'Payment & Registration Successful!' : 'Registration Successful!'}
                </h2>
                <p className="text-lg text-white/90">{feedback}</p>
              </div>

              {showWhatsAppLink && (
                <div className="mt-4">
                  <p className="text-white/80 mb-3">Join our WhatsApp group to stay connected:</p>
                  <a
                    href="https://rktdallas.live/JoinWhatsApp/RKTInspirations"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full font-medium transition-all duration-200 hover:scale-105"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.86 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                    </svg>
                    Join WhatsApp Group
                  </a>
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-white/20">
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFeedback('');
                    setShowWhatsAppLink(false);
                    setPaymentSuccess(false);
                  }}
                  className="text-white/70 hover:text-white underline text-sm"
                >
                  Register Another Person
                </button>
              </div>
            </div>
          </div>
        ) : showPaymentSummary ? (
          // Payment Summary View
          <PaymentSummary
            primaryRegistrant={primaryRegistrant}
            selectedBaseTicket={selectedBaseTicket}
            selectedAddons={selectedAddons}
            addons={addons}
            getTotalPrice={getTotalPrice}
            isSubmitting={isSubmitting}
            onBack={() => setShowPaymentSummary(false)}
            onProceedToPayment={handleProceedToPayment}
          />
        ) : showCheckout ? (
          // Checkout View
          clientSecret ? (
            <div className="max-w-2xl mx-auto">
              <div className="mb-6 flex justify-start">
                <button
                  type="button"
                  onClick={handleBackToForm}
                  className="rounded-2xl border border-white/20 bg-primaryDark px-4 py-2 text-sm font-bold text-white transition-all duration-300 hover:bg-white/20"
                >
                  Back to Payment Summary
                </button>
              </div>

              <Elements
                options={{
                  clientSecret: clientSecret,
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
                  email={primaryRegistrant.email}
                  firstName={primaryRegistrant.firstName}
                  lastName={primaryRegistrant.lastName}
                  phoneNumber={`${primaryRegistrant.countryCode}${primaryRegistrant.phone}`}
                  amount={getTotalPrice()}
                  currency="USD"
                  event="ticket-registration"
                  onPaymentSuccess={handlePaymentSuccess}
                />
              </Elements>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-4"></div>
              <p className="text-white">Setting up payment...</p>
            </div>
          )
        ) : (
          // Registration Form View
          <RegistrationFormView
            isLoadingTickets={isLoadingTickets}
            ticketError={ticketError}
            baseTickets={baseTickets}
            addons={addons}
            selectedBaseTicket={selectedBaseTicket}
            selectedAddons={selectedAddons}
            primaryRegistrant={primaryRegistrant}
            familyMembers={familyMembers}
            validationErrors={validationErrors}
            isSubmitting={isSubmitting}
            onBaseTicketSelection={handleBaseTicketSelection}
            onTicketChange={handleTicketChange}
            onPrimaryChange={handlePrimaryChange}
            onDateChange={handleDateChange}
            onFamilyMemberChange={handleFamilyMemberChange}
            onAddFamilyMember={addFamilyMember}
            onRemoveFamilyMember={removeFamilyMember}
            onSubmit={handleSubmit}
            getTotalPrice={getTotalPrice}
            getRequiredFamilyMemberCount={getRequiredFamilyMemberCount}
            onEnsureFamilyMembers={ensureFamilyMembersForFamilyPass}
          />
        )}
      </div>
    </section>
  );
};

export default RegistrationForm;
