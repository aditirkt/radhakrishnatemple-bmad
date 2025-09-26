'use client';

import React, { useState, useEffect, useRef } from 'react';

// Environment-based UUID configuration added for Navratri Tickets

const getEventUuid = () => {
  const isProduction = process.env.NODE_ENV === 'production' || process.env.VERCEL_ENV === 'production';
  return isProduction
    ? '1030f8a7-e87a-4887-b7fd-e5ad97179096' // Production UUID 1030f8a7-e87a-4887-b7fd-e5ad97179096 live uuid
    : '44ec9e22-7ea5-4ba7-a7da-9203c6e33fc6'; // for local development
};

import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

import { CheckoutForm } from '../payment-summary/checkout-form';

import { useUserStore } from './../../zustand/user-store';

import {
  validateName,
  validateEmail,
  validatePhone,
  validateCity,
  validateAdultAge,
  validateKidsAge,
} from './utils/validation';
import {
  EventTicket,
  EventAddon,
  SelectedBaseTicket,
  SelectedAddon,
  FamilyMember,
  KidsForm,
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
    // Handle deselection
    if (ticketId === 0) {
      setSelectedBaseTicket(null);
      return;
    }

    const ticket = baseTickets.find((t) => t.id === ticketId);
    if (ticket) {
      const ticketType = getTicketType(ticket.name);
      const ticketTitle = ticket.name.toLowerCase();

      // Uncheck All 11 Day Pass checkboxes when day pass is selected (but NOT family pass)
      const isDayPassTicket =
        ticketType === 'adult-pass' ||
        ticketType === 'kids-pass' ||
        (ticketTitle.includes('adult') &&
          !ticketTitle.includes('all 11 day pass') &&
          !ticketTitle.includes('family')) ||
        (ticketTitle.includes('kids') && !ticketTitle.includes('all 11 day pass') && !ticketTitle.includes('family')) ||
        (ticketTitle.includes('kid') && !ticketTitle.includes('all 11 day pass') && !ticketTitle.includes('family'));

      if (isDayPassTicket) {
        // Use setTimeout to ensure this runs after any other synchronous operations
        setTimeout(() => {
          setAll11DayPassCheckboxes({ adult: false, kids: false });
          setAll11DayPassCounters({ adult: 1, kids: 1 });
          setFamilyMembers([]);
          setKidsForms([]);
        }, 0);
      }

      // Reset All 11 Day Pass counter and forms when switching between Adult and Kids
      const isNewAll11DayPass = ticket.name.toLowerCase().includes('all 11 day pass');
      const isCurrentAll11DayPass =
        selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');

      if (isNewAll11DayPass) {
        // Always reset counters to 1 when selecting any All 11 Day Pass ticket
        setAll11DayPassCounters({ adult: 1, kids: 1 });

        // Clear forms when switching to All 11 Day Pass from any other ticket type
        if (!isCurrentAll11DayPass) {
          setFamilyMembers([]);
          setKidsForms([]);
        }

        // Clear any existing family pass or day pass addons when All 11 Day Pass is selected
        setSelectedAddons((prev) => {
          return prev.filter((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            if (!addonData) return true;

            // Keep only dandiya and garba addons, remove family pass and day pass addons
            const isFamilyPassAddon = addonData.title.toLowerCase().includes('family');
            const isDayPassAddon =
              (addonData.title.toLowerCase().includes('adult') || addonData.title.toLowerCase().includes('kid')) &&
              !addonData.title.toLowerCase().includes('all 11 day pass');
            const isDandiyaAddon = addonData.title.toLowerCase().includes('dandiya');
            const isGarbaAddon = addonData.title.toLowerCase().includes('garba');

            return (!isFamilyPassAddon && !isDayPassAddon) || isDandiyaAddon || isGarbaAddon;
          });
        });
      }

      // If clicking on already selected ticket, deselect it
      if (selectedBaseTicket?.ticketId === ticketId) {
        setSelectedBaseTicket(null);
        // Clear the corresponding addon
        setSelectedAddons((prev) => {
          const filtered = prev.filter((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            if (!addonData) return true;

            // Try exact match first
            if (addonData.title.toLowerCase() === ticket.name.toLowerCase()) {
              return false; // Remove this addon
            }
            // Try partial match for kids/adult tickets
            const isKidsTicket =
              ticket.name.toLowerCase().includes('kids') ||
              ticket.name.toLowerCase().includes('child') ||
              ticket.name.toLowerCase().trim() === 'kid';
            const isAdultTicket = ticket.name.toLowerCase().includes('adult');
            const isAddonKids =
              addonData.title.toLowerCase().includes('kids') ||
              addonData.title.toLowerCase().includes('child') ||
              addonData.title.toLowerCase().trim() === 'kid';
            const isAddonAdult = addonData.title.toLowerCase().includes('adult');

            const shouldRemove = (isKidsTicket && isAddonKids) || (isAdultTicket && isAddonAdult);
            return !shouldRemove; // Keep addon if it shouldn't be removed
          });

          return filtered;
        });

        // Auto-manage family members after clearing tickets
        // This is now handled by the useEffect hook
        // setTimeout(() => {
        //   manageFamilyMembersBasedOnTickets();
        // }, 100);
        return;
      }

      // Clear any existing addons that conflict with the new main ticket selection
      setSelectedAddons((prev) => {
        const filtered = prev.filter((addon) => {
          const addonData = addons.find((a) => a.id === addon.addonId);
          if (!addonData) return true;

          // Always preserve dandiya sticks and garba addons
          if (addonData.title.toLowerCase().includes('dandiya') || addonData.title.toLowerCase().includes('garba')) {
            return true; // Keep dandiya/garba addons
          }

          // Check if this addon matches the new main ticket (should be removed)
          const isNewTicketMatch =
            addonData.title.toLowerCase() === ticket.name.toLowerCase() ||
            // Partial match for kids/adult tickets
            ((ticket.name.toLowerCase().includes('kids') ||
              ticket.name.toLowerCase().includes('child') ||
              ticket.name.toLowerCase().trim() === 'kid') &&
              (addonData.title.toLowerCase().includes('kids') ||
                addonData.title.toLowerCase().includes('child') ||
                addonData.title.toLowerCase().trim() === 'kid')) ||
            (ticket.name.toLowerCase().includes('adult') && addonData.title.toLowerCase().includes('adult'));

          // Check if this addon matches the previous main ticket (should also be removed when switching)
          const isPreviousTicketMatch =
            selectedBaseTicket &&
            (addonData.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase() ||
              // Partial match for kids/adult tickets
              ((selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
                selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
                selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid') &&
                (addonData.title.toLowerCase().includes('kids') ||
                  addonData.title.toLowerCase().includes('child') ||
                  addonData.title.toLowerCase().trim() === 'kid')) ||
              (selectedBaseTicket.ticketName.toLowerCase().includes('adult') &&
                addonData.title.toLowerCase().includes('adult')));

          const shouldRemove = isNewTicketMatch || isPreviousTicketMatch;
          return !shouldRemove; // Keep addon if it shouldn't be removed
        });

        return filtered;
      });

      // Add the selected ticket type to addons with quantity 1
      const addonData = addons.find((a) => {
        // Try exact match first
        if (a.title.toLowerCase() === ticket.name.toLowerCase()) {
          return true;
        }
        // Try partial match for kids/adult tickets
        const isKidsTicket =
          ticket.name.toLowerCase().includes('kids') ||
          ticket.name.toLowerCase().includes('child') ||
          ticket.name.toLowerCase().trim() === 'kid';
        const isAdultTicket = ticket.name.toLowerCase().includes('adult');
        const isAddonKids =
          a.title.toLowerCase().includes('kids') ||
          a.title.toLowerCase().includes('child') ||
          a.title.toLowerCase().trim() === 'kid';
        const isAddonAdult = a.title.toLowerCase().includes('adult');

        return (isKidsTicket && isAddonKids) || (isAdultTicket && isAddonAdult);
      });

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

      setSelectedBaseTicket({
        ticketId: ticket.id,
        ticketName: ticket.name.trim(),
        price: ticket.price,
        quantity: 1,
        totalPrice: ticket.price,
        ticketType: ticketType,
      });

      // Reset age based on ticket type - prioritize adult when both are selected
      const hasAdultAddons = selectedAddons.some((addon) => {
        const addonData = addons.find((a) => a.id === addon.addonId);
        return addonData && addonData.title.toLowerCase().includes('adult');
      });

      if (hasAdultAddons || ticketType === 'adult-pass' || ticketType === 'all-10-day-adult') {
        setPrimaryRegistrant((prev) => ({
          ...prev,
          age: 18, // Set default age to 18 for adults
        }));
      } else if (ticketType === 'kids-pass' || ticketType === 'all-10-day-kids') {
        setPrimaryRegistrant((prev) => ({
          ...prev,
          age: 3, // Set default age to 3 for kids
        }));
      }

      // If Garba Workshop is selected as base ticket, clear non-workshop addons but keep workshop addons
      if (ticketType === 'garba-workshop') {
        setSelectedAddons((prev) => {
          const filteredAddons = prev.filter((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            if (!addonData) return false;

            // Keep only Garba Workshop addons
            const isWorkshopAddon =
              addonData.title.toLowerCase().includes('garba workshop') ||
              addonData.title.toLowerCase().includes('workshop');
            return isWorkshopAddon;
          });

          // If no Garba Workshop addon exists, add one
          if (filteredAddons.length === 0) {
            const workshopAddon = addons.find(
              (addon) =>
                addon.title.toLowerCase().includes('garba workshop') || addon.title.toLowerCase().includes('workshop'),
            );

            if (workshopAddon) {
              filteredAddons.push({
                addonId: workshopAddon.id,
                addonTitle: workshopAddon.title,
                price: parseFloat(workshopAddon.usdPrice),
                quantity: 1,
                totalPrice: parseFloat(workshopAddon.usdPrice),
              });
            }
          }

          return filteredAddons;
        });
        return;
      }

      // Clear workshop dates and addons when non-Garba Workshop tickets are selected
      if (!ticket.name.toLowerCase().includes('garba workshop') && !ticket.name.toLowerCase().includes('workshop')) {
        setPrimaryRegistrant((prev) => ({
          ...prev,
          selectedDates: [],
        }));

        // Clear Garba Workshop addons
        setSelectedAddons((prev) => {
          return prev.filter((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            if (!addonData) return true;

            // Remove Garba Workshop addons
            const isGarbaWorkshopAddon =
              addonData.title.toLowerCase().includes('garba workshop') ||
              addonData.title.toLowerCase().includes('workshop') ||
              addonData.title.toLowerCase().includes('garba');

            return !isGarbaWorkshopAddon;
          });
        });
      }

      // Uncheck Day Pass addons when conflicting base tickets are selected
      if (ticketTitle.includes('all 11 day pass') || ticketTitle.includes('family pass')) {
        setSelectedAddons((prev) => {
          return prev.filter((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            if (!addonData) return true;

            // Remove Day Pass addons (Adult/Kid) and Garba Workshop addons
            const isDayPassAddon =
              addonData.title.toLowerCase().includes('adult') || addonData.title.toLowerCase().includes('kid');

            const isGarbaWorkshopAddon =
              addonData.title.toLowerCase().includes('garba workshop') ||
              addonData.title.toLowerCase().includes('workshop') ||
              addonData.title.toLowerCase().includes('garba');

            return !isDayPassAddon && !isGarbaWorkshopAddon;
          });
        });
      }

      // Auto-set dates for 11-day passes, family pass, day pass, and garba workshop
      if (ticketType === 'all-10-day-adult' || ticketType === 'all-10-day-kids') {
        handleDateChange('startDate', TEN_DAY_START_DATE);
        handleDateChange('endDate', TEN_DAY_END_DATE);
      } else if (ticketType === 'family-pass') {
        const currentDate = new Date().toLocaleDateString('en-CA');
        handleDateChange('startDate', currentDate);
        handleDateChange('endDate', currentDate);
      } else if (ticketType === 'adult-pass' || ticketType === 'kids-pass') {
        const currentDate = new Date().toLocaleDateString('en-CA');
        handleDateChange('startDate', currentDate);
        handleDateChange('endDate', currentDate);
      } else if (ticketType === 'garba-workshop') {
        // Garba Workshop doesn't need specific dates, but clear any existing dates
        handleDateChange('startDate', '');
        handleDateChange('endDate', '');
        setPrimaryRegistrant((prev) => ({
          ...prev,
          selectedDates: [],
        }));

        // Clear non-workshop addons when Garba Workshop is selected as base ticket
        setSelectedAddons((prev) => {
          const filteredAddons = prev.filter((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            if (!addonData) return false;

            // Keep only Garba Workshop addons
            return (
              addonData.title.toLowerCase().includes('garba workshop') ||
              addonData.title.toLowerCase().includes('workshop')
            );
          });

          // If no Garba Workshop addon exists, add one
          if (filteredAddons.length === 0) {
            const workshopAddon = addons.find(
              (addon) =>
                addon.title.toLowerCase().includes('garba workshop') || addon.title.toLowerCase().includes('workshop'),
            );

            if (workshopAddon) {
              filteredAddons.push({
                addonId: workshopAddon.id,
                addonTitle: workshopAddon.title,
                price: parseFloat(workshopAddon.usdPrice),
                quantity: 1,
                totalPrice: parseFloat(workshopAddon.usdPrice),
              });
            }
          }

          return filteredAddons;
        });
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
            age: 18,
          });
        }
        setFamilyMembers(newMembers);
      } else if (
        ticket.name.toLowerCase().includes('kids') ||
        ticket.name.toLowerCase().includes('child') ||
        ticket.name.toLowerCase().trim() === 'kid'
      ) {
        // For kids main ticket, don't automatically select kids addon
        // The base ticket is sufficient - users can manually add more kids if needed

        // Immediately clear family members for kids main ticket
        setFamilyMembers([]);

        // Kids forms will be created by the useEffect based on the actual quantity
        // No need to create them immediately here

        // Auto-manage family members for kids ticket type
        // This is now handled by the useEffect hook
        // setTimeout(() => {
        //   manageFamilyMembersBasedOnTickets();
        // }, 100);
      } else {
        // Auto-manage family members for other ticket types
        // This is now handled by the useEffect hook
        // setTimeout(() => {
        //   manageFamilyMembersBasedOnTickets();
        // }, 100);
      }
    }
  };

  // Calculate number of days between start and end date
  const calculateDays = (startDate: string, endDate: string): number => {
    if (!startDate || !endDate) return 1; // Default to 1 day if dates are not selected

    const start = new Date(startDate);
    const end = new Date(endDate);
    const timeDiff = end.getTime() - start.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1; // +1 to include both start and end days

    return Math.max(1, daysDiff); // Ensure at least 1 day
  };

  // Calculate total price with day-based pricing
  const getTotalPrice = () => {
    const days = calculateDays(primaryRegistrant.startDate, primaryRegistrant.endDate);

    let total = 0;

    // Check if this is a Day Pass scenario (both adult and kid addons can be selected)
    const isDayPassScenario = selectedAddons.some((addon) => {
      const addonData = addons.find((a) => a.id === addon.addonId);
      return (
        addonData &&
        (addonData.title.toLowerCase().includes('adult') || addonData.title.toLowerCase().includes('kid')) &&
        !addonData.title.toLowerCase().includes('all 11 day pass')
      );
    });

    // Add base ticket price if selected
    if (selectedBaseTicket) {
      // Check if this is a kids main ticket - if so, skip main ticket price calculation
      // since we'll use the add-on price instead to avoid double counting
      // But exclude All 10 Day Pass tickets as they are fixed-price tickets
      const isKidsMainTicket =
        !selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass') &&
        (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
          selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
          selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid');

      // Skip base ticket price calculation for Day Pass scenarios to avoid double counting
      if (!isKidsMainTicket && !isDayPassScenario) {
        // Check if this is a fixed-price ticket (All 10 Day Pass, Garba Workshop, etc.)
        // This check must come FIRST to avoid conflicts with day-based ticket detection
        const isFixedPriceTicket =
          selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass') ||
          selectedBaseTicket.ticketName.toLowerCase().includes('garba workshop') ||
          selectedBaseTicket.ticketName.toLowerCase().includes('workshop');

        if (isFixedPriceTicket) {
          // For fixed-price tickets, use price as-is (no day multiplication) but multiply by quantity
          let price = selectedBaseTicket.price * selectedBaseTicket.quantity;

          // For All 11 Day Pass tickets, use counter values instead of quantity
          if (selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass')) {
            if (selectedBaseTicket.ticketName.toLowerCase().includes('adult')) {
              price = selectedBaseTicket.price * all11DayPassCounters.adult;

              // If both checkboxes are selected, also add the kids price
              if (all11DayPassCheckboxes.adult && all11DayPassCheckboxes.kids) {
                const kidsTicket = baseTickets.find(
                  (t) => t.name.toLowerCase().includes('all 11 day pass') && t.name.toLowerCase().includes('kids'),
                );
                if (kidsTicket) {
                  price += kidsTicket.price * all11DayPassCounters.kids;
                }
              }
            } else if (selectedBaseTicket.ticketName.toLowerCase().includes('kids')) {
              price = selectedBaseTicket.price * all11DayPassCounters.kids;

              // If both checkboxes are selected, also add the adult price
              if (all11DayPassCheckboxes.adult && all11DayPassCheckboxes.kids) {
                const adultTicket = baseTickets.find(
                  (t) => t.name.toLowerCase().includes('all 11 day pass') && t.name.toLowerCase().includes('adult'),
                );
                if (adultTicket) {
                  price += adultTicket.price * all11DayPassCounters.adult;
                }
              }
            }
          }

          // For Garba Workshop, multiply by the number of selected dates
          if (
            selectedBaseTicket.ticketName.toLowerCase().includes('garba workshop') ||
            selectedBaseTicket.ticketName.toLowerCase().includes('workshop')
          ) {
            if (primaryRegistrant.selectedDates && primaryRegistrant.selectedDates.length > 0) {
              price = price * primaryRegistrant.selectedDates.length;
            }
          }

          total += price;
        } else {
          // Check if this is a day-based ticket (adult, kids, or family)
          // But exclude fixed-price tickets that might contain these words
          const isDayBasedTicket =
            !selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass') &&
            !selectedBaseTicket.ticketName.toLowerCase().includes('workshop') &&
            (selectedBaseTicket.ticketName.toLowerCase().includes('adult') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
              selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid' ||
              selectedBaseTicket.ticketName.toLowerCase().includes('family'));

          if (isDayBasedTicket) {
            // For day-based tickets, multiply by quantity and days
            const price = selectedBaseTicket.price * selectedBaseTicket.quantity * days;
            total += price;
          } else {
            // For other tickets, use price as-is but multiply by quantity
            const price = selectedBaseTicket.price * selectedBaseTicket.quantity;
            total += price;
          }
        }
      }
    }

    // Add addon prices
    const addonTotal = selectedAddons.reduce((addonTotal, selectedAddon) => {
      const addon = addons.find((a) => a.id === selectedAddon.addonId);
      if (addon) {
        // Check if this is an adult or kids ticket that should be multiplied by days
        const isAdultOrKidsTicket =
          addon.title.toLowerCase().includes('adult') ||
          addon.title.toLowerCase().includes('kids') ||
          addon.title.toLowerCase().includes('child') ||
          addon.title.toLowerCase().trim() === 'kid';

        // Skip addons that match the main ticket type (to avoid double counting)
        const isAdultMainTicket =
          selectedBaseTicket &&
          selectedBaseTicket.ticketName.toLowerCase().includes('adult') &&
          !selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');

        const isKidsMainTicket =
          selectedBaseTicket &&
          (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
            selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
            selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid');

        const isGarbaWorkshopMainTicket =
          selectedBaseTicket &&
          (selectedBaseTicket.ticketName.toLowerCase().includes('garba workshop') ||
            selectedBaseTicket.ticketName.toLowerCase().includes('workshop'));

        // Skip adult addons when the main ticket is already an adult ticket (to avoid double counting)
        // BUT NOT in Day Pass scenarios where both adult and kid addons are allowed
        if (isAdultMainTicket && addon.title.toLowerCase().includes('adult') && !isDayPassScenario) {
          return addonTotal;
        }

        // For kids main tickets, skip the main ticket price calculation and only use add-on price
        // This prevents double counting since the add-on represents the total quantity
        // BUT NOT in Day Pass scenarios where both adult and kid addons are allowed
        if (
          isKidsMainTicket &&
          (addon.title.toLowerCase().includes('kids') ||
            addon.title.toLowerCase().includes('child') ||
            addon.title.toLowerCase().trim() === 'kid') &&
          !isDayPassScenario
        ) {
          // Don't skip the add-on - it represents the total kids quantity
          // The main ticket price will be skipped in the main ticket calculation
        }

        // Skip garba workshop addons when the main ticket is already a garba workshop ticket (to avoid double counting)
        if (
          isGarbaWorkshopMainTicket &&
          (addon.title.toLowerCase().includes('garba workshop') || addon.title.toLowerCase().includes('workshop'))
        ) {
          return addonTotal;
        }

        // Check if this is a family pass ticket
        const isFamilyTicket = addon.title.toLowerCase().includes('family');

        // Check if this is a fixed-price ticket (All 10 Day Pass, Garba Workshop, etc.)
        const isFixedPriceTicket =
          addon.title.toLowerCase().includes('all 11 day pass') ||
          addon.title.toLowerCase().includes('garba workshop') ||
          addon.title.toLowerCase().includes('workshop');

        if (isFixedPriceTicket) {
          // For fixed-price tickets, use price as-is (no day multiplication)
          let price = parseFloat(addon.usdPrice) * selectedAddon.quantity;

          // For Garba Workshop addons, multiply by the number of selected dates
          if (addon.title.toLowerCase().includes('garba workshop') || addon.title.toLowerCase().includes('workshop')) {
            if (primaryRegistrant.selectedDates && primaryRegistrant.selectedDates.length > 0) {
              price = price * primaryRegistrant.selectedDates.length;
            }
          }

          return addonTotal + price;
        } else if (isAdultOrKidsTicket || isFamilyTicket) {
          // Multiply by days for adult/kids/family tickets
          const price = parseFloat(addon.usdPrice) * selectedAddon.quantity * days;

          return addonTotal + price;
        } else {
          // For fixed-price tickets (All 10 Day Pass, workshops, etc.), use price as-is
          const price = parseFloat(addon.usdPrice) * selectedAddon.quantity;

          return addonTotal + price;
        }
      }
      return addonTotal;
    }, 0);

    total += addonTotal;

    return total;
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
    startDate: '',
    endDate: '',
    selectedDates: [],
    age: 0, // Will be set based on ticket type
    kidsGarba: false,
    youthGarba: false,
    promoCode: '',
  });

  // Family members state
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);

  // Kids forms state
  const [kidsForms, setKidsForms] = useState<KidsForm[]>([]);

  // All 11 Day Pass counter values
  const [all11DayPassCounters, setAll11DayPassCounters] = useState({ adult: 1, kids: 1 });

  // All 11 Day Pass checkbox states
  const [all11DayPassCheckboxes, setAll11DayPassCheckboxes] = useState({ adult: false, kids: false });

  // Promocode validation state
  const [promocodeData, setPromocodeData] = useState<{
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
  }>({
    isValid: false,
    data: null,
    error: null,
  });
  const [isPromocodeApplied, setIsPromocodeApplied] = useState(false);

  // Debounced promocode validation
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (primaryRegistrant.promoCode?.trim()) {
        void validatePromocode(primaryRegistrant.promoCode);
      } else {
        // Reset promocode data when field is cleared
        setPromocodeData({
          isValid: false,
          data: null,
          error: null,
        });
        setIsPromocodeApplied(false);
      }
    }, 1000); // Wait 1 second after user stops typing

    return () => clearTimeout(timeoutId);
  }, [primaryRegistrant.promoCode]);

  // Clear promocode when family pass is selected
  useEffect(() => {
    const hasFamilyPass = selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family');
    const hasFamilyPassAddon = selectedAddons.some((addon) => {
      const addonData = addons.find((a) => a.id === addon.addonId);
      return addonData && addonData.title.toLowerCase().includes('family');
    });

    if (hasFamilyPass || hasFamilyPassAddon) {
      // Clear promocode field and reset state
      setPrimaryRegistrant((prev) => ({ ...prev, promoCode: '' }));
      setPromocodeData({
        isValid: false,
        data: null,
        error: null,
      });
      setIsPromocodeApplied(false);
    }
  }, [selectedBaseTicket, selectedAddons, addons]);

  // Promocode validation function
  const validatePromocode = async (promocode: string) => {
    if (!promocode.trim()) {
      setPromocodeData({
        isValid: false,
        data: null,
        error: null,
      });
      return;
    }

    setPromocodeData({
      isValid: false,
      data: null,
      error: null,
    });

    try {
      const response = await fetch(
        `https://api.jkyog.org/api/event-promocode/check-promocode?eventUuid=${getEventUuid()}&promocode=${encodeURIComponent(promocode)}&registrationFormat=in_person`,
      );

      if (!response.ok) {
        throw new Error('Promocode validation failed');
      }

      const data = await response.json();

      // Check if promocode is expired
      const expirationDate = new Date(data.expirationDate as string);
      const now = new Date();

      if (expirationDate < now) {
        setPromocodeData({
          isValid: false,
          data: null,
          error: 'This promocode has expired',
        });
        return;
      }

      // Check if promocode usage limit is reached
      if (data.usageQuantity >= data.quantity) {
        setPromocodeData({
          isValid: false,
          data: null,
          error: 'This promocode has reached its usage limit',
        });
        return;
      }

      setPromocodeData({
        isValid: true,
        data: data,
        error: null,
      });
    } catch {
      setPromocodeData({
        isValid: false,
        data: null,
        error: 'Invalid promocode or network error',
      });
    } finally {
      // Validation complete
    }
  };

  // Calculate promocode discount
  const calculatePromocodeDiscount = (originalPrice: number) => {
    if (!isPromocodeApplied || !promocodeData.isValid || !promocodeData.data) {
      return 0;
    }

    const { type, discount, ticketType, applyToTotal } = promocodeData.data;

    // If applyToTotal is true, apply discount to entire total
    if (applyToTotal) {
      if (type === 'percentage') {
        return (originalPrice * discount) / 100;
      } else if (type === 'flat') {
        return Math.min(discount, originalPrice);
      }
      return 0;
    }

    // If applyToTotal is false, only apply discount to matching ticket types
    let eligiblePrice = 0;

    // Handle special case for "in_person" ticket type - apply only to Adult/Youth tickets, exclude Dandiya Sticks
    const isInPersonPromo = ticketType === 'in_person';

    // Check base ticket
    if (selectedBaseTicket) {
      const baseTicketType = getTicketType(selectedBaseTicket.ticketName);
      const shouldApplyToBaseTicket = isInPersonPromo || baseTicketType === ticketType;

      if (shouldApplyToBaseTicket) {
        if (selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass')) {
          if (selectedBaseTicket.ticketName.toLowerCase().includes('adult')) {
            eligiblePrice += selectedBaseTicket.price * all11DayPassCounters.adult;
          } else if (selectedBaseTicket.ticketName.toLowerCase().includes('kids')) {
            eligiblePrice += selectedBaseTicket.price * all11DayPassCounters.kids;
          }
        } else {
          eligiblePrice += selectedBaseTicket.price;
        }
      }
    }

    // Check addon tickets
    selectedAddons.forEach((addon) => {
      const addonData = addons.find((a) => a.id === addon.addonId);
      if (!addonData) return;

      // Always exclude Dandiya Sticks when applyToTotal is false
      const isDandiyaSticks = addonData.title.toLowerCase().includes('dandiya');

      if (isDandiyaSticks) {
        return; // Skip Dandiya Sticks completely
      }

      const addonTicketType = getTicketType(addonData.title);

      // For "in_person" promocodes, only apply to Adult/Youth tickets, not all tickets
      let shouldApplyToAddon = false;

      if (isInPersonPromo) {
        // Only apply to Adult/Youth tickets for "in_person" promocodes
        // Exclude separate "Kids" addons - only include Adult/Youth addons
        shouldApplyToAddon =
          addonData.title.toLowerCase().includes('adult') || addonData.title.toLowerCase().includes('youth');
      } else {
        // For other ticket types, use the original logic
        shouldApplyToAddon =
          addonTicketType === ticketType ||
          addonData.title.toLowerCase().includes('adult') ||
          addonData.title.toLowerCase().includes('youth') ||
          addonData.title.toLowerCase().includes('kids') ||
          addonData.title.toLowerCase().includes('child');
      }

      if (shouldApplyToAddon) {
        const price = parseFloat(addonData.usdPrice);
        let totalPrice = addon.quantity * price;

        // Check if this is a day-based ticket (Day Pass addons)
        const isDayBasedTicket =
          (addonData.title.toLowerCase().includes('adult') ||
            addonData.title.toLowerCase().includes('kids') ||
            addonData.title.toLowerCase().includes('child') ||
            addonData.title.toLowerCase().trim() === 'kid') &&
          !addonData.title.toLowerCase().includes('family');

        // Apply day multiplier for day-based tickets
        if (isDayBasedTicket) {
          const days = calculateDays(primaryRegistrant.startDate, primaryRegistrant.endDate);
          totalPrice = totalPrice * days;
        }

        eligiblePrice += totalPrice;
      }
    });

    // Apply discount to eligible price only
    if (type === 'percentage') {
      return (eligiblePrice * discount) / 100;
    } else if (type === 'flat') {
      return Math.min(discount, eligiblePrice);
    }

    return 0;
  };

  // Get total price with promocode discount applied
  const getTotalPriceWithDiscount = () => {
    const originalPrice = getTotalPrice();
    const discount = calculatePromocodeDiscount(originalPrice);
    return Math.max(0, originalPrice - discount);
  };

  // Effect to uncheck All 11 Day Pass checkboxes when Day Pass tickets are selected
  useEffect(() => {
    if (selectedBaseTicket) {
      const ticketName = selectedBaseTicket.ticketName.toLowerCase();
      const ticketType = selectedBaseTicket.ticketType;

      const isDayPassTicket =
        ticketName.includes('family') ||
        ticketType === 'adult-pass' ||
        ticketType === 'kids-pass' ||
        ticketType === 'family-pass' ||
        (ticketName.includes('adult') && !ticketName.includes('all 11 day pass')) ||
        (ticketName.includes('kids') && !ticketName.includes('all 11 day pass')) ||
        (ticketName.includes('kid') && !ticketName.includes('all 11 day pass'));

      if (isDayPassTicket && (all11DayPassCheckboxes.adult || all11DayPassCheckboxes.kids)) {
        setAll11DayPassCheckboxes({ adult: false, kids: false });
        setAll11DayPassCounters({ adult: 1, kids: 1 });
        setFamilyMembers([]);
        setKidsForms([]);
      }
    }
  }, [selectedBaseTicket, all11DayPassCheckboxes]);

  // Counter for generating unique IDs
  const [idCounter, setIdCounter] = useState(0);
  const idCounterRef = useRef(0);

  // Track if component has mounted to avoid hydration issues
  const [hasMounted, setHasMounted] = useState(false);

  // Set mounted state to avoid hydration issues
  useEffect(() => {
    setHasMounted(true);
  }, []);

  // Form generation is now handled directly in the checkbox and counter handlers
  // This prevents hydration issues by avoiding automatic form creation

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
  const [totalAmount, setTotalAmount] = useState<number | null>(null);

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
        startDate: '',
        endDate: '',
        selectedDates: [],
        age: 18,
        kidsGarba: false,
        youthGarba: false,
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
          `https://api.jkyog.org/api/event-ticket/get-event-tickets/${getEventUuid()}?currency=usd`,
        );

        if (!baseTicketsResponse.ok) {
          throw new Error(`Failed to fetch base tickets: ${baseTicketsResponse.status}`);
        }

        const baseTicketsData: EventTicket[] = await baseTicketsResponse.json();
        setBaseTickets(baseTicketsData);

        // Fetch addons
        const addonsResponse = await fetch(`https://api.jkyog.org/api/event-addon/get-event-addons/${getEventUuid()}`);

        if (!addonsResponse.ok) {
          throw new Error(`Failed to fetch addons: ${addonsResponse.status}`);
        }

        const addonsData: EventAddon[] = await addonsResponse.json();
        setAddons(addonsData);
      } catch {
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

      // Prevent other addons from being selected when Garba Workshop is the base ticket
      if (
        selectedBaseTicket &&
        selectedBaseTicket.ticketType === 'garba-workshop' &&
        !(ticket.title.toLowerCase().includes('garba workshop') || ticket.title.toLowerCase().includes('workshop'))
      ) {
        return prev; // Don't allow other addons when workshop is base ticket
      }

      // Handle Garba Workshop selection - automatically set as base ticket and clear all others
      if (
        quantity > 0 &&
        (ticket.title.toLowerCase().includes('garba workshop') || ticket.title.toLowerCase().includes('workshop'))
      ) {
        // Find the corresponding base ticket for Garba Workshop
        const workshopBaseTicket = baseTickets.find(
          (bt) => bt.name.toLowerCase().includes('garba workshop') || bt.name.toLowerCase().includes('workshop'),
        );

        if (workshopBaseTicket) {
          // Set Garba Workshop as base ticket (this will clear any existing base ticket)
          setSelectedBaseTicket({
            ticketId: workshopBaseTicket.id,
            ticketName: workshopBaseTicket.name.trim(),
            price: workshopBaseTicket.price,
            quantity: quantity,
            totalPrice: workshopBaseTicket.price * quantity,
            ticketType: getTicketType(workshopBaseTicket.name),
          });

          // Clear all other addons and return only the Garba Workshop addon
          return [
            {
              addonId: ticket.id,
              addonTitle: ticket.title,
              price: parseFloat(ticket.usdPrice),
              quantity: quantity,
              totalPrice: parseFloat(ticket.usdPrice) * quantity,
            },
          ];
        }
      }

      if (quantity === 0) {
        // If this was a Garba Workshop addon and we're removing it, also deselect the base ticket
        if (
          selectedBaseTicket &&
          selectedBaseTicket.ticketType === 'garba-workshop' &&
          (ticket.title.toLowerCase().includes('garba workshop') || ticket.title.toLowerCase().includes('workshop'))
        ) {
          setSelectedBaseTicket(null);
          setFamilyMembers([]); // Clear family members when Garba Workshop is deselected
        }
        // If this was a main ticket type and we're removing it, also deselect the base ticket
        else if (selectedBaseTicket && ticket.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase()) {
          setSelectedBaseTicket(null);
        } else {
          // Check if this is a Day Pass addon (adult or kid addon, not All 11 Day Pass)
          const isDayPassAddon =
            (ticket.title.toLowerCase().includes('adult') || ticket.title.toLowerCase().includes('kid')) &&
            !ticket.title.toLowerCase().includes('all 11 day pass');

          // Check if this is an adult addon being removed
          const isAdultAddon = ticket.title.toLowerCase().includes('adult');
          const isBaseTicketAdult = selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('adult');

          if (isDayPassAddon && isAdultAddon && isBaseTicketAdult) {
            // If this is an adult addon being removed and the base ticket is adult, deselect the base ticket
            setSelectedBaseTicket(null);
          }
          // Check if this is a kid ticket being removed and there are adult addons remaining
          else {
            const isKidsTicket =
              ticket.title.toLowerCase().includes('kids') ||
              ticket.title.toLowerCase().includes('child') ||
              ticket.title.toLowerCase().trim() === 'kid';
            const isBaseTicketKids =
              selectedBaseTicket &&
              (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
                selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
                selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid');

            if (isKidsTicket && isBaseTicketKids) {
              // Check if there are adult addons remaining
              const remainingAddons = prev.filter((t) => t.addonId !== ticketId);
              const hasAdultAddons = remainingAddons.some((addon) => {
                const addonData = addons.find((a) => a.id === addon.addonId);
                return addonData && addonData.title.toLowerCase().includes('adult');
              });

              if (hasAdultAddons) {
                // Switch base ticket back to adult
                const adultBaseTicket = baseTickets.find(
                  (bt) => bt.name.toLowerCase().includes('adult') && !bt.name.toLowerCase().includes('all 11 day pass'),
                );
                if (adultBaseTicket) {
                  setSelectedBaseTicket({
                    ticketId: adultBaseTicket.id,
                    ticketName: adultBaseTicket.name.trim(),
                    price: adultBaseTicket.price,
                    quantity: 1,
                    totalPrice: adultBaseTicket.price,
                    ticketType: getTicketType(adultBaseTicket.name),
                  });
                }
              } else {
                // No adult addons remaining, deselect base ticket
                setSelectedBaseTicket(null);
              }
            } else {
              // Only deselect base ticket if it's an exact match with the addon being removed
              const isExactMatch =
                selectedBaseTicket && ticket.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase();

              if (isExactMatch) {
                setSelectedBaseTicket(null);
              }
            }
          }
        }
        return prev.filter((t) => t.addonId !== ticketId);
      } else {
        // Auto-select base ticket if no base ticket is selected and this is a main ticket type
        if (!selectedBaseTicket && quantity > 0) {
          // Check for exact matches first
          let matchingBaseTicket = baseTickets.find((bt) => bt.name.toLowerCase() === ticket.title.toLowerCase());

          // If no exact match, check for Day Pass addons (Adult/Kid tickets)
          if (!matchingBaseTicket) {
            const isDayPassAddon =
              (ticket.title.toLowerCase().includes('adult') || ticket.title.toLowerCase().includes('kid')) &&
              !ticket.title.toLowerCase().includes('all 11 day pass');

            if (isDayPassAddon) {
              // Find the corresponding base ticket (Adult or Kid)
              if (ticket.title.toLowerCase().includes('adult')) {
                matchingBaseTicket = baseTickets.find(
                  (bt) => bt.name.toLowerCase().includes('adult') && !bt.name.toLowerCase().includes('all 11 day pass'),
                );
              } else if (ticket.title.toLowerCase().includes('kid')) {
                matchingBaseTicket = baseTickets.find(
                  (bt) =>
                    (bt.name.toLowerCase().includes('kids') ||
                      bt.name.toLowerCase().includes('child') ||
                      bt.name.toLowerCase().trim() === 'kid') &&
                    !bt.name.toLowerCase().includes('all 11 day pass'),
                );
              }
            }
          }

          if (matchingBaseTicket) {
            const ticketType = getTicketType(matchingBaseTicket.name);

            setSelectedBaseTicket({
              ticketId: matchingBaseTicket.id,
              ticketName: matchingBaseTicket.name.trim(),
              price: matchingBaseTicket.price,
              quantity: 1,
              totalPrice: matchingBaseTicket.price,
              ticketType: ticketType,
            });

            // Reset age based on ticket type - prioritize adult when both are selected
            const hasAdultAddons = selectedAddons.some((addon) => {
              const addonData = addons.find((a) => a.id === addon.addonId);
              return addonData && addonData.title.toLowerCase().includes('adult');
            });

            if (hasAdultAddons || ticketType === 'adult-pass' || ticketType === 'all-10-day-adult') {
              setPrimaryRegistrant((prev) => ({
                ...prev,
                age: 18, // Set default age to 18 for adults
              }));
            } else if (ticketType === 'kids-pass' || ticketType === 'all-10-day-kids') {
              setPrimaryRegistrant((prev) => ({
                ...prev,
                age: 3, // Set default age to 3 for kids
              }));
            }
          }
        } else if (selectedBaseTicket && quantity > 0) {
          // If a base ticket is already selected, check if we need to switch to a different one
          const isDayPassAddon =
            (ticket.title.toLowerCase().includes('adult') || ticket.title.toLowerCase().includes('kid')) &&
            !ticket.title.toLowerCase().includes('all 11 day pass');

          if (isDayPassAddon) {
            // Check if the current base ticket is a Day Pass type
            const currentBaseTicketIsDayPass =
              selectedBaseTicket.ticketName.toLowerCase().includes('adult') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
              selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid';

            // Check if the current base ticket is a non-Day Pass type (Family Pass, All 11 Day Pass, etc.)
            const currentBaseTicketIsNonDayPass =
              selectedBaseTicket.ticketName.toLowerCase().includes('family') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('garba workshop') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('workshop');

            const addonIsAdult = ticket.title.toLowerCase().includes('adult');
            const addonIsKid = ticket.title.toLowerCase().includes('kid');

            // Switch base ticket if:
            // 1. Current base ticket is not a Day Pass type (Family Pass, etc.) - always switch
            // 2. Current base ticket is Day Pass but doesn't match the addon type
            const shouldSwitchBaseTicket =
              currentBaseTicketIsNonDayPass ||
              (currentBaseTicketIsDayPass &&
                ((addonIsAdult && !selectedBaseTicket.ticketName.toLowerCase().includes('adult')) ||
                  (addonIsKid &&
                    !selectedBaseTicket.ticketName.toLowerCase().includes('kids') &&
                    !selectedBaseTicket.ticketName.toLowerCase().includes('child') &&
                    selectedBaseTicket.ticketName.toLowerCase().trim() !== 'kid')));

            if (shouldSwitchBaseTicket) {
              let matchingBaseTicket = null;

              if (addonIsAdult) {
                matchingBaseTicket = baseTickets.find(
                  (bt) => bt.name.toLowerCase().includes('adult') && !bt.name.toLowerCase().includes('all 11 day pass'),
                );
              } else if (addonIsKid) {
                matchingBaseTicket = baseTickets.find(
                  (bt) =>
                    (bt.name.toLowerCase().includes('kids') ||
                      bt.name.toLowerCase().includes('child') ||
                      bt.name.toLowerCase().trim() === 'kid') &&
                    !bt.name.toLowerCase().includes('all 11 day pass'),
                );
              }

              if (matchingBaseTicket) {
                const ticketType = getTicketType(matchingBaseTicket.name);

                setSelectedBaseTicket({
                  ticketId: matchingBaseTicket.id,
                  ticketName: matchingBaseTicket.name.trim(),
                  price: matchingBaseTicket.price,
                  quantity: 1,
                  totalPrice: matchingBaseTicket.price,
                  ticketType: ticketType,
                });

                // Reset age based on ticket type - prioritize adult when both are selected
                const hasAdultAddons = selectedAddons.some((addon) => {
                  const addonData = addons.find((a) => a.id === addon.addonId);
                  return addonData && addonData.title.toLowerCase().includes('adult');
                });

                if (hasAdultAddons || ticketType === 'adult-pass' || ticketType === 'all-10-day-adult') {
                  setPrimaryRegistrant((prev) => ({
                    ...prev,
                    age: 18, // Set default age to 18 for adults
                  }));
                } else if (ticketType === 'kids-pass' || ticketType === 'all-10-day-kids') {
                  setPrimaryRegistrant((prev) => ({
                    ...prev,
                    age: 3, // Set default age to 3 for kids
                  }));
                }
              }
            }
          }
        }

        if (existing) {
          const updatedAddons = prev.map((t) =>
            t.addonId === ticketId ? { ...t, quantity, totalPrice: parseFloat(ticket.usdPrice) * quantity } : t,
          );

          // Update selectedBaseTicket quantity if this is the main ticket type
          const isExactMatch =
            selectedBaseTicket && ticket.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase();
          const isPartialMatch =
            selectedBaseTicket &&
            ((ticket.title.toLowerCase().includes('adult') &&
              selectedBaseTicket.ticketName.toLowerCase().includes('adult')) ||
              (ticket.title.toLowerCase().includes('kid') &&
                selectedBaseTicket.ticketName.toLowerCase().includes('kid')));

          if (isExactMatch || isPartialMatch) {
            setSelectedBaseTicket((prev) =>
              prev
                ? {
                    ...prev,
                    quantity: quantity,
                    totalPrice: prev.price * quantity,
                  }
                : null,
            );
          }

          return updatedAddons;
        } else {
          const newAddons = [
            ...prev,
            {
              addonId: ticketId,
              addonTitle: ticket.title,
              price: parseFloat(ticket.usdPrice),
              quantity,
              totalPrice: parseFloat(ticket.usdPrice) * quantity,
            },
          ];

          // Update selectedBaseTicket quantity if this is the main ticket type
          const isExactMatch =
            selectedBaseTicket && ticket.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase();
          const isPartialMatch =
            selectedBaseTicket &&
            ((ticket.title.toLowerCase().includes('adult') &&
              selectedBaseTicket.ticketName.toLowerCase().includes('adult')) ||
              (ticket.title.toLowerCase().includes('kid') &&
                selectedBaseTicket.ticketName.toLowerCase().includes('kid')));

          if (isExactMatch || isPartialMatch) {
            setSelectedBaseTicket((prev) =>
              prev
                ? {
                    ...prev,
                    quantity: quantity,
                    totalPrice: prev.price * quantity,
                  }
                : null,
            );
          }

          // Update Garba Workshop base ticket quantity when addon quantity changes
          if (
            selectedBaseTicket &&
            selectedBaseTicket.ticketType === 'garba-workshop' &&
            (ticket.title.toLowerCase().includes('garba workshop') || ticket.title.toLowerCase().includes('workshop'))
          ) {
            setSelectedBaseTicket((prev) =>
              prev
                ? {
                    ...prev,
                    quantity: quantity,
                    totalPrice: prev.price * quantity,
                  }
                : null,
            );
          }

          // Set default dates for Day Pass addons if no dates are currently set
          if (
            (ticket.title.toLowerCase().includes('adult') || ticket.title.toLowerCase().includes('kid')) &&
            (!primaryRegistrant.startDate || !primaryRegistrant.endDate)
          ) {
            const currentDate = new Date().toLocaleDateString('en-CA');
            handleDateChange('startDate', currentDate);
            handleDateChange('endDate', currentDate);
          }

          return newAddons;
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
          age: 18,
        });
      }
      setFamilyMembers(newMembers);
    } else if (
      ticket &&
      (ticket.title.toLowerCase().includes('garba workshop') || ticket.title.toLowerCase().includes('workshop'))
    ) {
      if (quantity > 1) {
        // Create family members for Garba Workshop based on quantity
        // Pattern: quantity - 1 = number of member forms needed
        const memberCount = Math.max(0, quantity - 1);
        const newMembers: FamilyMember[] = [];
        for (let i = 0; i < memberCount; i++) {
          newMembers.push({
            id: `garba-workshop-${Date.now()}-${i}`,
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            countryCode: '+1',
            age: 18,
          });
        }
        setFamilyMembers(newMembers);
      } else {
        // Clear family members if quantity is 1 or 0
        setFamilyMembers([]);
      }
    } else {
      // Auto-manage family members based on ticket quantities for other ticket types
      // This is now handled by the useEffect hook
      // setTimeout(() => {
      //   manageFamilyMembersBasedOnTickets();
      // }, 100);
    }
  };

  const handlePrimaryChange = (id: string, field: string, value: string | boolean) => {
    setPrimaryRegistrant((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Clear feedback when user starts typing
    if (feedback) {
      setFeedback('');
    }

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
        case 'age': {
          // Check if this is a kid-only selection
          const isKidsMainTicket =
            selectedBaseTicket &&
            (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
              selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid');

          const hasAdultAddons = selectedAddons.some((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            return addonData && addonData.title.toLowerCase().includes('adult');
          });

          const isKidOnly = isKidsMainTicket && !hasAdultAddons;
          validationResult = isKidOnly ? validateKidsAge(value) : validateAdultAge(value);
          break;
        }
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
    // Clear feedback when user changes dates
    if (feedback) {
      setFeedback('');
    }

    if (field === 'selectedDates') {
      setPrimaryRegistrant((prev) => ({
        ...prev,
        selectedDates: value as string[],
      }));
    } else {
      setPrimaryRegistrant((prev) => {
        const updated = {
          ...prev,
          [field]: value as string,
        };

        return updated;
      });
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

    // Clear feedback when user starts typing
    if (feedback) {
      setFeedback('');
    }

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
        case 'age':
          // For family members, always use adult age validation
          validationResult = validateAdultAge(value);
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

  const handleKidsFormChange = (id: string, field: string, value: string | number | boolean) => {
    setKidsForms((prev) => prev.map((form) => (form.id === id ? { ...form, [field]: value } : form)));

    // Clear feedback when user starts typing
    if (feedback) {
      setFeedback('');
    }

    // Real-time validation for kids forms
    let validationResult: { isValid: boolean; message: string } | null = null;

    if (typeof value === 'string') {
      switch (field) {
        case 'firstName':
        case 'lastName':
          validationResult = validateName(value);
          break;
      }
    } else if (typeof value === 'number') {
      switch (field) {
        case 'age':
          validationResult = validateKidsAge(value);
          break;
      }
    }

    if (validationResult && !validationResult.isValid) {
      setValidationErrors((prev) => ({
        ...prev,
        kids: {
          ...prev.kids,
          [id]: {
            ...prev.kids?.[id],
            [field]: validationResult!.message,
          },
        },
      }));
    } else {
      setValidationErrors((prev) => ({
        ...prev,
        kids: {
          ...prev.kids,
          [id]: {
            ...prev.kids?.[id],
            [field]: undefined,
          },
        },
      }));
    }
  };

  // Helper function to check if dates fall within Garba range (22nd-25th)
  const isWithinGarbaDateRange = React.useCallback((startDate: string, endDate: string) => {
    if (!startDate || !endDate) return false;

    // Parse dates as local dates to avoid timezone issues
    const start = new Date(startDate + 'T00:00:00');
    const end = new Date(endDate + 'T00:00:00');

    // Check if any date in the range falls on 22nd, 24th, 27th, 28th, or 29th
    const garbaDates = [22, 24, 27, 28, 29]; // September dates

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const day = d.getDate();
      const month = d.getMonth() + 1; // getMonth() returns 0-11

      // Check if it's September and the day is one of the Garba dates
      if (month === 9 && garbaDates.includes(day)) {
        return true;
      }
    }

    return false;
  }, []);

  // Helper function to check if specific Garba dates are selected
  const hasKidsGarbaDates = React.useCallback((startDate: string, endDate: string) => {
    if (!startDate || !endDate) return false;

    // Parse dates as local dates to avoid timezone issues
    const start = new Date(startDate + 'T00:00:00');
    const end = new Date(endDate + 'T00:00:00');
    const kidsGarbaDates = [22, 24, 27, 28, 29]; // 22nd and 24th

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const day = d.getDate();
      const month = d.getMonth() + 1;

      if (month === 9 && kidsGarbaDates.includes(day)) {
        return true;
      }
    }

    return false;
  }, []);

  const hasYouthGarbaDates = React.useCallback((startDate: string, endDate: string) => {
    if (!startDate || !endDate) return false;

    // Parse dates as local dates to avoid timezone issues
    const start = new Date(startDate + 'T00:00:00');
    const end = new Date(endDate + 'T00:00:00');
    const youthGarbaDates = [23, 25]; // 23rd and 25th

    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const day = d.getDate();
      const month = d.getMonth() + 1;

      if (month === 9 && youthGarbaDates.includes(day)) {
        return true;
      }
    }

    return false;
  }, []);

  // Helper function to check if there are kids forms with age 3-10
  const hasKidsInAgeRange = React.useCallback(() => {
    // Check kids forms
    const hasKidsInForms = kidsForms.some((form) => form.age >= 3 && form.age <= 10);

    // Check if primary registrant is a kid (age 3-10)
    const isPrimaryRegistrantKid = primaryRegistrant.age >= 3 && primaryRegistrant.age <= 10;

    return hasKidsInForms || isPrimaryRegistrantKid;
  }, [kidsForms, primaryRegistrant.age]);

  // Helper function to check if there are adults/youth with age 11-20
  const hasYouthInAgeRange = React.useCallback(() => {
    // Check primary registrant
    if (primaryRegistrant.age >= 11 && primaryRegistrant.age <= 20) {
      return true;
    }

    // Check family members
    return familyMembers.some((member) => member.age >= 11 && member.age <= 20);
  }, [primaryRegistrant.age, familyMembers]);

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

  // Function to ensure family members and kids forms are created for family passes
  const ensureFamilyMembersForFamilyPass = React.useCallback(() => {
    const isFamilyTicket = hasFamilyTicket();

    if (isFamilyTicket) {
      // For family pass, we need exactly 1 family member and 2 kids forms
      const needsFamilyMember = familyMembers.length !== 1;
      const needsKidsForms = kidsForms.length !== 2;

      if (needsFamilyMember || needsKidsForms) {
        const newMembers: FamilyMember[] = [];
        const newKidsForms: KidsForm[] = [];

        // Create 1 family member form
        newMembers.push({
          id: `family-${Date.now()}-0`,
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          countryCode: '+1',
          age: 18,
        });

        // Create 2 kids forms
        for (let i = 0; i < 2; i++) {
          newKidsForms.push({
            id: `kids-${Date.now()}-${i}`,
            firstName: '',
            lastName: '',
            age: 10,
          });
        }

        // Only update if we need to create forms
        if (needsFamilyMember) {
          setFamilyMembers(newMembers);
        }
        if (needsKidsForms) {
          setKidsForms(newKidsForms);
        }
      }
    }
  }, [hasFamilyTicket, selectedAddons]);

  // Handler for All 11 Day Pass checkbox changes
  const handleAll11DayPassCheckboxChange = React.useCallback(
    (ticketType: 'adult' | 'kids', checked: boolean) => {
      // If checking any All 11 Day Pass checkbox, clear Day Pass tickets and checkboxes
      if (checked) {
        // Clear any selected Day Pass base tickets
        if (
          selectedBaseTicket &&
          (selectedBaseTicket.ticketType === 'adult-pass' ||
            selectedBaseTicket.ticketType === 'kids-pass' ||
            selectedBaseTicket.ticketType === 'family-pass')
        ) {
          setSelectedBaseTicket(null);
        }

        // Clear Day Pass addons and Garba Workshop addons
        setSelectedAddons((prev) => {
          const filtered = prev.filter((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            if (!addonData) return true;

            // Keep only dandiya and garba addons, remove Day Pass addons and Garba Workshop addons
            const isDayPassAddon =
              (addonData.title.toLowerCase().includes('adult') || addonData.title.toLowerCase().includes('kid')) &&
              !addonData.title.toLowerCase().includes('all 11 day pass');
            const isFamilyPassAddon = addonData.title.toLowerCase().includes('family');
            const isDandiyaAddon = addonData.title.toLowerCase().includes('dandiya');
            const isGarbaAddon = addonData.title.toLowerCase().includes('garba');
            const isGarbaWorkshopAddon =
              addonData.title.toLowerCase().includes('garba workshop') ||
              addonData.title.toLowerCase().includes('workshop');

            // Priority: Remove Garba Workshop addons first, then keep only dandiya and non-workshop garba
            const shouldKeep =
              !isGarbaWorkshopAddon &&
              ((!isDayPassAddon && !isFamilyPassAddon) || isDandiyaAddon || (isGarbaAddon && !isGarbaWorkshopAddon));
            return shouldKeep;
          });
          return filtered;
        });

        // Clear family members and kids forms from Day Pass selections
        setFamilyMembers([]);
        setKidsForms([]);
      }

      setAll11DayPassCheckboxes((prev) => {
        const newCheckboxes = { ...prev, [ticketType]: checked };

        // If both are selected, set the main ticket to Adult and age to adult
        if (checked && newCheckboxes.adult && newCheckboxes.kids) {
          // Both selected - set to Adult ticket type and adult age
          const adultTicket = baseTickets.find(
            (t) => t.name.toLowerCase().includes('all 11 day pass') && t.name.toLowerCase().includes('adult'),
          );
          if (adultTicket) {
            setSelectedBaseTicket({
              ticketId: adultTicket.id,
              ticketName: adultTicket.name,
              price: adultTicket.price,
              quantity: 1,
              totalPrice: adultTicket.price,
              ticketType: 'all-10-day-adult',
            });
            setPrimaryRegistrant((prev) => ({
              ...prev,
              age: 18,
            }));

            // Create forms when both are selected
            if (hasMounted) {
              setTimeout(() => {
                // Create kids forms based on kids counter
                const kidsFormsToCreate = all11DayPassCounters.kids;
                const newKidsForms: KidsForm[] = [];
                for (let i = 0; i < kidsFormsToCreate; i++) {
                  newKidsForms.push({
                    id: `all11daypass-kids-${idCounterRef.current + i}`,
                    firstName: '',
                    lastName: '',
                    age: 3,
                  });
                }
                setKidsForms(newKidsForms);
                idCounterRef.current += kidsFormsToCreate;
                setIdCounter(idCounterRef.current);

                // Create family member forms for adults only (kids are handled separately in kidsForms)
                const adultFormsToCreate = all11DayPassCounters.adult - 1; // -1 because primary registrant is not a family member

                if (adultFormsToCreate > 0) {
                  const newMembers: FamilyMember[] = [];

                  // Add adult family members (only if adult quantity > 1)
                  for (let i = 0; i < adultFormsToCreate; i++) {
                    newMembers.push({
                      id: `all11daypass-adult-${idCounterRef.current + kidsFormsToCreate + i}`,
                      firstName: '',
                      lastName: '',
                      email: '',
                      phone: '',
                      countryCode: '+1',
                      age: 18,
                      ticketType: 'All 11 Day Pass - Adult',
                    });
                  }

                  setFamilyMembers(newMembers);
                  idCounterRef.current += adultFormsToCreate;
                  setIdCounter(idCounterRef.current);
                } else {
                  setFamilyMembers([]);
                }
              }, 0);
            }
          }
        } else if (ticketType === 'adult' && checked) {
          // Only adult selected
          const adultTicket = baseTickets.find(
            (t) => t.name.toLowerCase().includes('all 11 day pass') && t.name.toLowerCase().includes('adult'),
          );
          if (adultTicket) {
            setSelectedBaseTicket({
              ticketId: adultTicket.id,
              ticketName: adultTicket.name,
              price: adultTicket.price,
              quantity: 1,
              totalPrice: adultTicket.price,
              ticketType: 'all-10-day-adult',
            });
            setPrimaryRegistrant((prev) => ({
              ...prev,
              age: 18,
            }));

            // Generate forms for adult selection
            if (hasMounted) {
              setTimeout(() => {
                const formCount = Math.max(0, all11DayPassCounters.adult - 1);
                if (formCount === 0) {
                  setFamilyMembers([]);
                } else {
                  const newMembers: FamilyMember[] = [];
                  for (let i = 0; i < formCount; i++) {
                    newMembers.push({
                      id: `all11daypass-adult-${idCounterRef.current + i}`,
                      firstName: '',
                      lastName: '',
                      email: '',
                      phone: '',
                      countryCode: '+1',
                      age: 18,
                      ticketType: 'All 11 Day Pass - Adult',
                    });
                  }
                  setFamilyMembers(newMembers);
                  idCounterRef.current += formCount;
                  setIdCounter(idCounterRef.current);
                }
                setKidsForms([]);
              }, 0);
            }
          }
        } else if (ticketType === 'kids' && checked) {
          // Only kids selected
          const kidsTicket = baseTickets.find(
            (t) => t.name.toLowerCase().includes('all 11 day pass') && t.name.toLowerCase().includes('kids'),
          );
          if (kidsTicket) {
            setSelectedBaseTicket({
              ticketId: kidsTicket.id,
              ticketName: kidsTicket.name,
              price: kidsTicket.price,
              quantity: 1,
              totalPrice: kidsTicket.price,
              ticketType: 'all-10-day-kids',
            });
            setPrimaryRegistrant((prev) => ({
              ...prev,
              age: 3,
            }));

            // Generate forms for kids selection
            if (hasMounted) {
              setTimeout(() => {
                const formCount = Math.max(0, all11DayPassCounters.kids - 1);
                if (formCount === 0) {
                  setKidsForms([]);
                } else {
                  const newKidsForms: KidsForm[] = [];
                  for (let i = 0; i < formCount; i++) {
                    newKidsForms.push({
                      id: `all11daypass-kids-${idCounterRef.current + i}`,
                      firstName: '',
                      lastName: '',
                      age: 3,
                    });
                  }
                  setKidsForms(newKidsForms);
                  idCounterRef.current += formCount;
                  setIdCounter(idCounterRef.current);
                }
                setFamilyMembers([]);
              }, 0);
            }
          }
        } else if (!checked) {
          // Unchecked - handle different scenarios
          if (!newCheckboxes.adult && !newCheckboxes.kids) {
            // Both unchecked - clear everything
            setSelectedBaseTicket(null);
            setFamilyMembers([]);
            setKidsForms([]);
          } else if (newCheckboxes.adult && !newCheckboxes.kids) {
            // Only adult remains selected - switch to adult ticket and clear kids forms
            const adultTicket = baseTickets.find(
              (t) => t.name.toLowerCase().includes('all 11 day pass') && t.name.toLowerCase().includes('adult'),
            );
            if (adultTicket) {
              setSelectedBaseTicket({
                ticketId: adultTicket.id,
                ticketName: adultTicket.name,
                price: adultTicket.price,
                quantity: 1,
                totalPrice: adultTicket.price,
                ticketType: 'all-10-day-adult',
              });
              setPrimaryRegistrant((prev) => ({
                ...prev,
                age: 18,
              }));
            }
            setKidsForms([]);

            // Generate forms for adult selection
            if (hasMounted) {
              setTimeout(() => {
                const formCount = Math.max(0, all11DayPassCounters.adult - 1);
                if (formCount === 0) {
                  setFamilyMembers([]);
                } else {
                  const newMembers: FamilyMember[] = [];
                  for (let i = 0; i < formCount; i++) {
                    newMembers.push({
                      id: `all11daypass-adult-${idCounterRef.current + i}`,
                      firstName: '',
                      lastName: '',
                      email: '',
                      phone: '',
                      countryCode: '+1',
                      age: 18,
                      ticketType: 'All 11 Day Pass - Adult',
                    });
                  }
                  setFamilyMembers(newMembers);
                  idCounterRef.current += formCount;
                  setIdCounter(idCounterRef.current);
                }
              }, 0);
            }
          } else if (!newCheckboxes.adult && newCheckboxes.kids) {
            // Only kids remains selected - switch to kids ticket and clear adult forms
            const kidsTicket = baseTickets.find(
              (t) => t.name.toLowerCase().includes('all 11 day pass') && t.name.toLowerCase().includes('kids'),
            );
            if (kidsTicket) {
              setSelectedBaseTicket({
                ticketId: kidsTicket.id,
                ticketName: kidsTicket.name,
                price: kidsTicket.price,
                quantity: 1,
                totalPrice: kidsTicket.price,
                ticketType: 'all-10-day-kids',
              });
              setPrimaryRegistrant((prev) => ({
                ...prev,
                age: 3,
              }));
            }
            setFamilyMembers([]);

            // Generate forms for kids selection
            if (hasMounted) {
              setTimeout(() => {
                const formCount = Math.max(0, all11DayPassCounters.kids - 1);
                if (formCount === 0) {
                  setKidsForms([]);
                } else {
                  const newKidsForms: KidsForm[] = [];
                  for (let i = 0; i < formCount; i++) {
                    newKidsForms.push({
                      id: `all11daypass-kids-${idCounterRef.current + i}`,
                      firstName: '',
                      lastName: '',
                      age: 3,
                    });
                  }
                  setKidsForms(newKidsForms);
                  idCounterRef.current += formCount;
                  setIdCounter(idCounterRef.current);
                }
              }, 0);
            }
          }
        }

        return newCheckboxes;
      });
    },
    [baseTickets, all11DayPassCounters, hasMounted, idCounter, selectedBaseTicket, addons],
  );

  // Handler for All 11 Day Pass counter  changes
  const handleAll11DayPassCounterChange = React.useCallback(
    (ticketType: 'adult' | 'kids', quantity: number) => {
      // Update the counter for the changed type
      if (ticketType === 'adult') {
        setAll11DayPassCounters((prev) => ({ ...prev, adult: quantity }));
      } else {
        setAll11DayPassCounters((prev) => ({ ...prev, kids: quantity }));
      }

      // Handle form generation for both checkboxes selected
      if (all11DayPassCheckboxes.adult && all11DayPassCheckboxes.kids) {
        setTimeout(() => {
          // Create kids forms based on kids counter
          const kidsFormsToCreate = ticketType === 'kids' ? quantity : all11DayPassCounters.kids;
          const newKidsForms: KidsForm[] = [];
          for (let i = 0; i < kidsFormsToCreate; i++) {
            newKidsForms.push({
              id: `all11daypass-kids-${idCounterRef.current + i}`,
              firstName: '',
              lastName: '',
              age: 3,
            });
          }
          setKidsForms(newKidsForms);
          idCounterRef.current += kidsFormsToCreate;
          setIdCounter(idCounterRef.current);

          // Create family member forms for adults only (kids are handled separately in kidsForms)
          const currentAdultCount = ticketType === 'adult' ? quantity : all11DayPassCounters.adult;
          const adultFormsToCreate = currentAdultCount - 1; // -1 because primary registrant is not a family member

          if (adultFormsToCreate > 0) {
            const newMembers: FamilyMember[] = [];

            // Add adult family members (only if adult quantity > 1)
            for (let i = 0; i < adultFormsToCreate; i++) {
              newMembers.push({
                id: `all11daypass-adult-${idCounterRef.current + kidsFormsToCreate + i}`,
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                countryCode: '+1',
                age: 18,
                ticketType: 'All 11 Day Pass - Adult',
              });
            }

            setFamilyMembers(newMembers);
            idCounterRef.current += adultFormsToCreate;
            setIdCounter(idCounterRef.current);
          } else {
            setFamilyMembers([]);
          }
        }, 0);
        return; // Exit early to prevent the else block from executing
      } else {
        // Original logic for single checkbox selection
        const formCount = Math.max(0, quantity - 1);

        if (ticketType === 'adult') {
          // For Adult counter, create family members
          if (formCount === 0) {
            setFamilyMembers([]);
          } else {
            const newMembers: FamilyMember[] = [];
            for (let i = 0; i < formCount; i++) {
              newMembers.push({
                id: `all11daypass-adult-${idCounterRef.current + i}`,
                firstName: '',
                lastName: '',
                email: '',
                phone: '',
                countryCode: '+1',
                age: 18,
                ticketType: 'All 11 Day Pass - Adult',
              });
            }
            setFamilyMembers(newMembers);
            idCounterRef.current += formCount;
            setIdCounter(idCounterRef.current);
          }
          setKidsForms([]);
        } else if (ticketType === 'kids') {
          // For Kids counter, create kids forms
          if (formCount === 0) {
            setKidsForms([]);
          } else {
            const newKidsForms: KidsForm[] = [];
            for (let i = 0; i < formCount; i++) {
              newKidsForms.push({
                id: `all11daypass-kids-${idCounterRef.current + i}`,
                firstName: '',
                lastName: '',
                age: 3,
              });
            }
            setKidsForms(newKidsForms);
            idCounterRef.current += formCount;
            setIdCounter(idCounterRef.current);
          }
        }
      }
    },
    [all11DayPassCheckboxes, all11DayPassCounters],
  );

  // Helper function to calculate required family member count
  const getRequiredFamilyMemberCount = () => {
    // Check if base ticket is a family pass
    if (selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family')) {
      return 3;
    }

    // If it's a kids main ticket, we still need to check for adult add-ons
    // The function will continue to count adult add-ons below

    // Check if family ticket is selected in addons
    const hasFamilyTicketSelected = selectedAddons.some((addon) => {
      const ticket = addons.find((t) => t.id === addon.addonId);
      return ticket && ticket.title.toLowerCase().includes('family');
    });

    // For family tickets, always require 1 family member (plus 2 kids forms)
    if (hasFamilyTicketSelected) {
      return 1;
    }

    let totalTicketsNeeded = 0;

    // Count total tickets needed (excluding the primary registrant)
    for (const addon of selectedAddons) {
      const ticket = addons.find((t) => t.id === addon.addonId);
      if (ticket) {
        // Check if this is an adult or kids ticket (excluding family passes)
        const isFamilyTicket = ticket.title.toLowerCase().includes('family');
        const isAdultTicket =
          (ticket.title.toLowerCase().includes('adult') ||
            ticket.title.toLowerCase().includes('pass') ||
            ticket.title.toLowerCase().includes('11-day') ||
            ticket.title.toLowerCase().includes('all 11 day')) &&
          !isFamilyTicket;
        const isKidsTicket =
          ticket.title.toLowerCase().includes('kids') ||
          ticket.title.toLowerCase().includes('child') ||
          ticket.title.toLowerCase().trim() === 'kid';

        if (isAdultTicket || isKidsTicket) {
          totalTicketsNeeded += addon.quantity;
        }
      }
    }

    // Remove 1 from total if primary registrant is counted in the tickets
    // Only do this if the base ticket is an adult ticket (not kids ticket)
    if (selectedBaseTicket) {
      const isFamilyTicket = selectedBaseTicket.ticketName.toLowerCase().includes('family');
      const isBaseTicketAdult =
        (selectedBaseTicket.ticketName.toLowerCase().includes('adult') ||
          selectedBaseTicket.ticketName.toLowerCase().includes('pass') ||
          selectedBaseTicket.ticketName.toLowerCase().includes('11-day') ||
          selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day')) &&
        !isFamilyTicket;

      // Only subtract 1 if the base ticket is an adult ticket
      if (isBaseTicketAdult) {
        totalTicketsNeeded = Math.max(0, totalTicketsNeeded - 1);
      }
    }

    return totalTicketsNeeded;
  };

  // Helper function to check if two adults are selected (excluding family passes)
  const hasTwoAdultsSelected = () => {
    // Don't apply this logic for family passes
    if (hasFamilyTicket()) {
      return false;
    }

    let adultTicketCount = 0;

    // Count adult tickets from addons (excluding family passes)
    for (const addon of selectedAddons) {
      const ticket = addons.find((t) => t.id === addon.addonId);
      if (ticket) {
        const isFamilyTicket = ticket.title.toLowerCase().includes('family');
        const isAdultTicket =
          (ticket.title.toLowerCase().includes('adult') ||
            ticket.title.toLowerCase().includes('pass') ||
            ticket.title.toLowerCase().includes('11-day') ||
            ticket.title.toLowerCase().includes('all 11 day')) &&
          !isFamilyTicket;

        if (isAdultTicket) {
          adultTicketCount += addon.quantity;
        }
      }
    }

    // Check if base ticket is adult ticket (excluding family passes)
    if (selectedBaseTicket) {
      const isFamilyTicket = selectedBaseTicket.ticketName.toLowerCase().includes('family');
      const isBaseTicketAdult =
        (selectedBaseTicket.ticketName.toLowerCase().includes('adult') ||
          selectedBaseTicket.ticketName.toLowerCase().includes('pass') ||
          selectedBaseTicket.ticketName.toLowerCase().includes('11-day') ||
          selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day')) &&
        !isFamilyTicket;
      if (isBaseTicketAdult) {
        adultTicketCount += 1;
      }
    }

    return adultTicketCount >= 2;
  };

  const removeFamilyMember = (id: string) => {
    // Check if this is a family pass ticket
    const hasFamilyTicketSelected = hasFamilyTicket();

    // For family passes, don't allow removing members if we're at the minimum required
    if (hasFamilyTicketSelected && familyMembers.length <= 1) {
      alert('Family pass requires exactly 1 family member form (plus 2 kids forms).');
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

  const removeKidsForm = (id: string) => {
    const updatedForms = kidsForms.filter((form) => form.id !== id);
    setKidsForms(updatedForms);

    // Clear validation errors for removed form
    if (validationErrors.kids?.[id]) {
      setValidationErrors((prev) => ({
        ...prev,
        kids: {
          ...prev.kids,
          [id]: undefined,
        },
      }));
    }
  };

  // Auto-manage family members when selectedAddons changes
  useEffect(() => {
    if (selectedAddons.length > 0 || selectedBaseTicket) {
      // Skip form management for All 11 Day Pass tickets (they use counter-based management)
      const isAll11DayPass =
        selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');
      if (isAll11DayPass) {
        return; // Skip this useEffect for All 11 Day Pass tickets
      }

      // Check if family ticket is selected (either as main ticket or addon)
      const hasFamilyTicketSelected =
        (selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family')) ||
        selectedAddons.some((addon) => {
          const ticket = addons.find((t) => t.id === addon.addonId);
          return ticket && ticket.title.toLowerCase().includes('family');
        });

      // Check if main ticket is a kids ticket
      const isKidsMainTicket =
        selectedBaseTicket &&
        (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
          selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
          selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid');

      if (hasFamilyTicketSelected) {
        // For family tickets, ensure exactly 1 member + 2 kids forms
        if (familyMembers.length !== 1 || kidsForms.length !== 2) {
          const newMembers: FamilyMember[] = [];
          const newKidsForms: KidsForm[] = [];

          // Create 1 family member form
          newMembers.push({
            id: `family-${Date.now()}-0`,
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            countryCode: '+1',
            age: 18,
          });

          // Create 2 kids forms
          for (let i = 0; i < 2; i++) {
            newKidsForms.push({
              id: `kids-${Date.now()}-${i}`,
              firstName: '',
              lastName: '',
              age: 10,
            });
          }

          setFamilyMembers(newMembers);
          setKidsForms(newKidsForms);
        }
      } else if (isKidsMainTicket) {
        // For kids main ticket, ensure we have kids forms

        // Check if there are adult add-ons selected
        const hasAdultAddons = selectedAddons.some((addon) => {
          const addonData = addons.find((a) => a.id === addon.addonId);
          return addonData && addonData.title.toLowerCase().includes('adult');
        });

        // Only clear family members if there are no adult add-ons
        if (!hasAdultAddons && familyMembers.length > 0) {
          setFamilyMembers([]);
        } else if (hasAdultAddons) {
          // Create family member forms based on adult add-on quantity (quantity - 1 logic)
          const adultAddons = selectedAddons.filter((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            return addonData && addonData.title.toLowerCase().includes('adult');
          });

          // Calculate total quantity from all adult add-ons
          let totalAdultQuantity = 0;
          adultAddons.forEach((addon) => {
            totalAdultQuantity += addon.quantity;
          });

          // For adults: quantity - 1 (1 adult = 0 forms, 2 adults = 1 form, 3 adults = 2 forms)
          const adultFormsToCreate = Math.max(0, totalAdultQuantity - 1);

          // Create the required number of family member forms
          if (familyMembers.length !== adultFormsToCreate) {
            const newMembers: FamilyMember[] = [];
            const twoAdultsSelected = hasTwoAdultsSelected();
            for (let i = 0; i < adultFormsToCreate; i++) {
              const isFirstMember = i === 0;
              newMembers.push({
                id: `family-${Date.now()}-${i}`,
                firstName: twoAdultsSelected && isFirstMember ? primaryRegistrant.firstName : '',
                lastName: twoAdultsSelected && isFirstMember ? primaryRegistrant.lastName : '',
                email: twoAdultsSelected && isFirstMember ? primaryRegistrant.email : '',
                phone: twoAdultsSelected && isFirstMember ? primaryRegistrant.phone : '',
                countryCode: twoAdultsSelected && isFirstMember ? primaryRegistrant.countryCode : '+1',
                age: twoAdultsSelected && isFirstMember ? primaryRegistrant.age : 18,
              });
            }
            setFamilyMembers(newMembers);
          }
        }

        // Create kids forms based on add-on quantity
        const kidsAddons = selectedAddons.filter((addon) => {
          const addonData = addons.find((a) => a.id === addon.addonId);
          return (
            addonData &&
            (addonData.title.toLowerCase().includes('kids') ||
              addonData.title.toLowerCase().includes('child') ||
              addonData.title.toLowerCase().trim() === 'kid')
          );
        });

        // Calculate total quantity from all kids add-ons
        let totalKidsQuantity = 0;
        kidsAddons.forEach((addon) => {
          totalKidsQuantity += addon.quantity;
        });

        // Check if both adult and kids are selected
        const hasAdultAddonsInKidsMain = selectedAddons.some((addon) => {
          const addonData = addons.find((a) => a.id === addon.addonId);
          return addonData && addonData.title.toLowerCase().includes('adult');
        });

        // Check if main ticket is kids ticket
        const isMainTicketKids =
          selectedBaseTicket &&
          (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
            selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
            selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid');

        // If both adult and kids are selected, use original logic (quantity = forms)
        // If only kids are selected (either main ticket or addons), use quantity - 1 logic
        const formsToCreate =
          hasAdultAddonsInKidsMain || isMainTicketKids ? totalKidsQuantity : Math.max(0, totalKidsQuantity - 1);

        if (kidsForms.length !== formsToCreate) {
          const newKidsForms: KidsForm[] = [];
          for (let i = 0; i < formsToCreate; i++) {
            newKidsForms.push({
              id: `kids-${Date.now()}-${i}`,
              firstName: '',
              lastName: '',
              age: 10,
            });
          }
          setKidsForms(newKidsForms);
        }
      } else {
        // For other ticket types (but not kids main ticket), use quantity - 1 logic for adults
        const adultAddons = selectedAddons.filter((addon) => {
          const addonData = addons.find((a) => a.id === addon.addonId);
          return addonData && addonData.title.toLowerCase().includes('adult');
        });

        // Calculate total quantity from all adult add-ons
        let totalAdultQuantity = 0;
        adultAddons.forEach((addon) => {
          totalAdultQuantity += addon.quantity;
        });

        // For adults: quantity - 1 (1 adult = 0 forms, 2 adults = 1 form, 3 adults = 2 forms)
        const adultFormsToCreate = Math.max(0, totalAdultQuantity - 1);

        // Create the required number of family member forms
        if (familyMembers.length !== adultFormsToCreate) {
          const newMembers: FamilyMember[] = [];
          const twoAdultsSelected = hasTwoAdultsSelected();
          for (let i = 0; i < adultFormsToCreate; i++) {
            const isFirstMember = i === 0;
            newMembers.push({
              id: `family-${Date.now()}-${i}`,
              firstName: twoAdultsSelected && isFirstMember ? primaryRegistrant.firstName : '',
              lastName: twoAdultsSelected && isFirstMember ? primaryRegistrant.lastName : '',
              email: twoAdultsSelected && isFirstMember ? primaryRegistrant.email : '',
              phone: twoAdultsSelected && isFirstMember ? primaryRegistrant.phone : '',
              countryCode: twoAdultsSelected && isFirstMember ? primaryRegistrant.countryCode : '+1',
              age: twoAdultsSelected && isFirstMember ? primaryRegistrant.age : 18,
            });
          }
          setFamilyMembers(newMembers);
        }

        // Create kids forms if kids add-ons are selected
        const kidsAddons = selectedAddons.filter((addon) => {
          const addonData = addons.find((a) => a.id === addon.addonId);
          return (
            addonData &&
            (addonData.title.toLowerCase().includes('kids') ||
              addonData.title.toLowerCase().includes('child') ||
              addonData.title.toLowerCase().trim() === 'kid')
          );
        });

        // Calculate total quantity from all kids add-ons
        let totalKidsQuantity = 0;
        kidsAddons.forEach((addon) => {
          totalKidsQuantity += addon.quantity;
        });

        // Check if both adult and kids are selected
        const hasAdultAddons = selectedAddons.some((addon) => {
          const addonData = addons.find((a) => a.id === addon.addonId);
          return addonData && addonData.title.toLowerCase().includes('adult');
        });

        // If both adult and kids are selected, use original logic (quantity = forms)
        // If only kids are selected, use quantity - 1 logic
        const formsToCreate = hasAdultAddons ? totalKidsQuantity : Math.max(0, totalKidsQuantity - 1);

        if (kidsForms.length !== formsToCreate) {
          const newKidsForms: KidsForm[] = [];
          for (let i = 0; i < formsToCreate; i++) {
            newKidsForms.push({
              id: `kids-${Date.now()}-${i}`,
              firstName: '',
              lastName: '',
              age: 10,
            });
          }
          setKidsForms(newKidsForms);
        }
      }
    }
  }, [selectedAddons, selectedBaseTicket, addons]); // Removed familyMembers.length to prevent infinite loops

  // Backup effect to ensure family members are created for family passes
  useEffect(() => {
    ensureFamilyMembersForFamilyPass();
  }, [selectedAddons, selectedBaseTicket, ensureFamilyMembersForFamilyPass]); // Include selectedBaseTicket and the function itself

  // Effect to handle kids form management when dates change
  useEffect(() => {
    // Skip this useEffect for All 11 Day Pass tickets (they use counter-based management)
    const isAll11DayPass =
      selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');
    if (isAll11DayPass) {
      return; // Skip this useEffect for All 11 Day Pass tickets
    }

    // Check if main ticket is kids ticket
    const isMainTicketKids =
      selectedBaseTicket &&
      (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
        selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
        selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid');

    if (isMainTicketKids && primaryRegistrant.startDate && primaryRegistrant.endDate) {
      // Get kids addons
      const kidsAddons = selectedAddons.filter((addon) => {
        const addonData = addons.find((a) => a.id === addon.addonId);
        return (
          addonData &&
          (addonData.title.toLowerCase().includes('kids') ||
            addonData.title.toLowerCase().includes('child') ||
            addonData.title.toLowerCase().trim() === 'kid')
        );
      });

      // Calculate total quantity from all kids add-ons
      let totalKidsQuantity = 0;
      kidsAddons.forEach((addon) => {
        totalKidsQuantity += addon.quantity;
      });

      // Check if there are adult add-ons selected
      const hasAdultAddons = selectedAddons.some((addon) => {
        const addonData = addons.find((a) => a.id === addon.addonId);
        return addonData && addonData.title.toLowerCase().includes('adult');
      });

      // If only kids are selected (no adult addons), use quantity - 1 logic
      const formsToCreate = hasAdultAddons ? totalKidsQuantity : Math.max(0, totalKidsQuantity - 1);

      if (kidsForms.length !== formsToCreate) {
        const newKidsForms: KidsForm[] = [];
        for (let i = 0; i < formsToCreate; i++) {
          newKidsForms.push({
            id: `kids-${Date.now()}-${i}`,
            firstName: '',
            lastName: '',
            age: 10,
          });
        }

        setKidsForms(newKidsForms);
      }
    }
  }, [
    primaryRegistrant.startDate,
    primaryRegistrant.endDate,
    selectedAddons,
    selectedBaseTicket,
    addons,
    kidsForms.length,
  ]);

  // Immediate effect to create family members and kids forms when family pass is detected
  useEffect(() => {
    if (hasFamilyTicket() && familyMembers.length === 0 && kidsForms.length === 0) {
      const newMembers: FamilyMember[] = [];
      const newKidsForms: KidsForm[] = [];

      // Create 1 family member form
      newMembers.push({
        id: `family-${Date.now()}-0`,
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        countryCode: '+1',
        age: 18,
      });

      // Create 2 kids forms
      for (let i = 0; i < 2; i++) {
        newKidsForms.push({
          id: `kids-${Date.now()}-${i}`,
          firstName: '',
          lastName: '',
          age: 10,
        });
      }

      setFamilyMembers(newMembers);
      setKidsForms(newKidsForms);
    }
  }, [selectedAddons]);

  // Handle Garba Workshop member form creation when addon quantity changes
  useEffect(() => {
    if (selectedBaseTicket && selectedBaseTicket.ticketType === 'garba-workshop') {
      // Find the Garba Workshop addon to get its quantity
      const garbaAddon = selectedAddons.find((addon) => {
        const addonData = addons.find((a) => a.id === addon.addonId);
        return (
          addonData &&
          (addonData.title.toLowerCase().includes('garba workshop') ||
            addonData.title.toLowerCase().includes('workshop'))
        );
      });

      const quantity = garbaAddon ? garbaAddon.quantity : 0;

      if (quantity > 1) {
        // Create family members for Garba Workshop based on quantity
        // Pattern: quantity - 1 = number of member forms needed
        const memberCount = Math.max(0, quantity - 1);
        const newMembers: FamilyMember[] = [];
        for (let i = 0; i < memberCount; i++) {
          newMembers.push({
            id: `garba-workshop-${Date.now()}-${i}`,
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            countryCode: '+1',
            age: 18,
          });
        }
        setFamilyMembers(newMembers);
      } else {
        // Clear family members if quantity is 1 or 0
        setFamilyMembers([]);
      }
    }
  }, [selectedAddons, selectedBaseTicket?.ticketType, addons]);

  // Scroll to field and highlight it
  const scrollToField = (fieldId: string) => {
    const element = document.getElementById(fieldId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      element.focus();
      // Add red border temporarily
      element.style.borderColor = '#ef4444';
      element.style.borderWidth = '2px';
      setTimeout(() => {
        element.style.borderColor = '';
        element.style.borderWidth = '';
      }, 3000);
    }
  };

  // Validate primary registrant form
  const validatePrimaryRegistrant = () => {
    // Check required fields and scroll to first missing one
    if (!primaryRegistrant.firstName) {
      scrollToField('primary-firstName');
      return { isValid: false, message: 'First Name is required' };
    }
    if (!primaryRegistrant.lastName) {
      scrollToField('primary-lastName');
      return { isValid: false, message: 'Last Name is required' };
    }
    if (!primaryRegistrant.email) {
      scrollToField('primary-email');
      return { isValid: false, message: 'Email is required' };
    }
    if (!primaryRegistrant.phone) {
      scrollToField('primary-phone');
      return { isValid: false, message: 'Phone is required' };
    }
    if (!primaryRegistrant.city) {
      scrollToField('primary-city');
      return { isValid: false, message: 'City is required' };
    }

    // Validate individual fields
    const nameValidation = validateName(primaryRegistrant.firstName);
    if (!nameValidation.isValid) {
      scrollToField('primary-firstName');
      return { isValid: false, message: nameValidation.message };
    }

    const lastNameValidation = validateName(primaryRegistrant.lastName);
    if (!lastNameValidation.isValid) {
      scrollToField('primary-lastName');
      return { isValid: false, message: lastNameValidation.message };
    }

    const emailValidation = validateEmail(primaryRegistrant.email);
    if (!emailValidation.isValid) {
      scrollToField('primary-email');
      return { isValid: false, message: emailValidation.message };
    }

    const phoneValidation = validatePhone(primaryRegistrant.phone, primaryRegistrant.countryCode);
    if (!phoneValidation.isValid) {
      scrollToField('primary-phone');
      return { isValid: false, message: phoneValidation.message };
    }

    const cityValidation = validateCity(primaryRegistrant.city);
    if (!cityValidation.isValid) {
      scrollToField('primary-city');
      return { isValid: false, message: cityValidation.message };
    }

    // Check if this is a kid-only selection for primary registrant
    const isKidsMainTicket =
      selectedBaseTicket &&
      (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
        selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
        selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid');

    const hasAdultAddons = selectedAddons.some((addon) => {
      const addonData = addons.find((a) => a.id === addon.addonId);
      return addonData && addonData.title.toLowerCase().includes('adult');
    });

    const isKidOnly = isKidsMainTicket && !hasAdultAddons;
    const ageValidation = isKidOnly ? validateKidsAge(primaryRegistrant.age) : validateAdultAge(primaryRegistrant.age);
    if (!ageValidation.isValid) {
      scrollToField('primary-age');
      return { isValid: false, message: ageValidation.message };
    }

    return { isValid: true, message: '' };
  };

  // Validate family members
  const validateFamilyMembers = () => {
    for (let i = 0; i < familyMembers.length; i++) {
      const member = familyMembers[i];
      const memberPrefix = `family-${member.id}`;

      if (!member.firstName) {
        scrollToField(`${memberPrefix}-firstName`);
        return { isValid: false, message: `Family Member ${i + 1} - First Name is required` };
      }
      if (!member.lastName) {
        scrollToField(`${memberPrefix}-lastName`);
        return { isValid: false, message: `Family Member ${i + 1} - Last Name is required` };
      }
      if (!member.email) {
        scrollToField(`${memberPrefix}-email`);
        return { isValid: false, message: `Family Member ${i + 1} - Email is required` };
      }
      // Phone is optional for family members, so we skip the required check

      const nameValidation = validateName(member.firstName);
      if (!nameValidation.isValid) {
        scrollToField(`${memberPrefix}-firstName`);
        return { isValid: false, message: nameValidation.message };
      }

      const lastNameValidation = validateName(member.lastName);
      if (!lastNameValidation.isValid) {
        scrollToField(`${memberPrefix}-lastName`);
        return { isValid: false, message: lastNameValidation.message };
      }

      const emailValidation = validateEmail(member.email);
      if (!emailValidation.isValid) {
        scrollToField(`${memberPrefix}-email`);
        return { isValid: false, message: emailValidation.message };
      }

      // Only validate phone if it's provided (phone is optional for family members)
      if (member.phone) {
        const phoneValidation = validatePhone(member.phone, member.countryCode);
        if (!phoneValidation.isValid) {
          scrollToField(`${memberPrefix}-phone`);
          return { isValid: false, message: phoneValidation.message };
        }
      }

      const ageValidation = validateAdultAge(member.age);
      if (!ageValidation.isValid) {
        scrollToField(`${memberPrefix}-age`);
        return { isValid: false, message: `Family Member ${i + 1} - ${ageValidation.message}` };
      }
    }

    return { isValid: true, message: '' };
  };

  // Validate kids forms
  const validateKidsForms = () => {
    for (let i = 0; i < kidsForms.length; i++) {
      const form = kidsForms[i];
      const formPrefix = `kids-${form.id}`;

      if (!form.firstName) {
        scrollToField(`${formPrefix}-firstName`);
        return { isValid: false, message: `Kids Form ${i + 1} - First Name is required` };
      }
      if (!form.lastName) {
        scrollToField(`${formPrefix}-lastName`);
        return { isValid: false, message: `Kids Form ${i + 1} - Last Name is required` };
      }
      if (!form.age) {
        scrollToField(`${formPrefix}-age`);
        return { isValid: false, message: `Kids Form ${i + 1} - Age is required` };
      }

      const nameValidation = validateName(form.firstName);
      if (!nameValidation.isValid) {
        scrollToField(`${formPrefix}-firstName`);
        return { isValid: false, message: nameValidation.message };
      }

      const lastNameValidation = validateName(form.lastName);
      if (!lastNameValidation.isValid) {
        scrollToField(`${formPrefix}-lastName`);
        return { isValid: false, message: lastNameValidation.message };
      }

      // Validate age using the new kids age validation
      const ageValidation = validateKidsAge(form.age);
      if (!ageValidation.isValid) {
        scrollToField(`${formPrefix}-age`);
        return { isValid: false, message: `Kids Form ${i + 1} - ${ageValidation.message}` };
      }
    }

    return { isValid: true, message: '' };
  };

  // Validate form before submission
  const validateForm = () => {
    // Check if no tickets are selected (normal registration)
    const noTicketsSelected = !selectedBaseTicket && selectedAddons.length === 0;

    // Validate primary registrant form
    const primaryValidation = validatePrimaryRegistrant();
    if (!primaryValidation.isValid) {
      setFeedback(primaryValidation.message);
      return false;
    }

    // Validate family members if they exist
    const familyValidation = validateFamilyMembers();
    if (!familyValidation.isValid) {
      setFeedback(familyValidation.message);
      return false;
    }

    // Validate kids forms if they exist
    const kidsValidation = validateKidsForms();
    if (!kidsValidation.isValid) {
      setFeedback(kidsValidation.message);
      return false;
    }

    if (noTicketsSelected) {
      return true;
    }

    // For ticket registration, validate ticket selection
    if (!selectedBaseTicket) {
      setFeedback('Please select a base ticket type (Kids or Adult) before submitting.');
      return false;
    }

    // Check if there are any addons selected (including the base ticket addon)
    // Allow submission if base ticket is selected, even without additional addons
    const hasSelectedAddons = selectedAddons.length > 0;
    const hasBaseTicket = selectedBaseTicket !== null;

    if (!hasSelectedAddons && !hasBaseTicket) {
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
              addonData.title.toLowerCase().includes('11-day') ||
              addonData.title.toLowerCase().includes('all 11 day'))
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
                addonData.title.toLowerCase().includes('11-day') ||
                addonData.title.toLowerCase().includes('all 11 day'))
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
          // Scroll to the main event date selection section
          const mainEventSection = document.getElementById('main-event-dates');
          if (mainEventSection) {
            mainEventSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Add red border to the section
            mainEventSection.style.borderColor = '#ef4444';
            mainEventSection.style.borderWidth = '2px';
            setTimeout(() => {
              mainEventSection.style.borderColor = '';
              mainEventSection.style.borderWidth = '';
            }, 3000);
          }
          setFeedback(mainEventValidation.message);
          return false;
        }
      }

      // Validate workshop dates if workshop is selected
      if (hasGarbaWorkshop || selectedBaseTicket.ticketType === 'garba-workshop') {
        // Simple validation: check if at least one workshop date is selected
        const numberOfSelectedDates = primaryRegistrant.selectedDates?.length || 0;
        const workshopValidation = {
          isValid: numberOfSelectedDates > 0,
          message: numberOfSelectedDates === 0 ? 'Please select at least one date for Garba Workshop' : '',
        };

        if (!workshopValidation.isValid) {
          // Scroll to the Garba Workshop date selection section
          const garbaSection = document.getElementById('garba-workshop-dates');
          if (garbaSection) {
            garbaSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // Add red border to the section
            garbaSection.style.borderColor = '#ef4444';
            garbaSection.style.borderWidth = '2px';
            setTimeout(() => {
              garbaSection.style.borderColor = '';
              garbaSection.style.borderWidth = '';
            }, 3000);
          }
          setFeedback(workshopValidation.message);
          return false;
        }
      }
    }

    // Check if there are any paid tickets (base ticket or addons)
    const hasPaidBaseTicket = selectedBaseTicket && selectedBaseTicket.price > 0;
    const hasPaidAddons = selectedAddons.some((addon) => {
      const addonData = addons.find((a) => a.id === addon.addonId);
      const isPaid = addonData && parseFloat(addonData.usdPrice) > 0;
      return isPaid;
    });

    if (hasPaidBaseTicket || hasPaidAddons) {
      setShowPaymentSummary(true);
      return false;
    }

    return true;
  };

  const submitRegistration = async () => {
    if (!validateForm()) {
      //setFeedback('Please fix the validation errors before submitting.');
      return;
    }

    // Check if no tickets are selected
    const noTicketsSelected = !selectedBaseTicket && selectedAddons.length === 0;

    // Check if there are paid tickets (only when tickets are actually selected)
    const hasPaidBaseTicket = selectedBaseTicket && selectedBaseTicket.price > 0;
    const hasPaidAddons = selectedAddons.some((ticket) => ticket.price > 0);
    const hasPaidTickets = !noTicketsSelected && (hasPaidBaseTicket || hasPaidAddons);

    if (hasPaidTickets) {
      setShowPaymentSummary(true);
      return;
    }

    setIsSubmitting(true);
    setFeedback('Submitting...');
    setShowWhatsAppLink(false);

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
        startDate: '',
        endDate: '',
        selectedDates: [],
        age: 18,
        kidsGarba: false,
        youthGarba: false,
      });

      setFamilyMembers([]);
      setKidsForms([]);
      setValidationErrors({});
      setSelectedAddons([]);
    } catch (error) {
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
        eventUuid: getEventUuid(),
        contactInformation: {
          firstName: primaryRegistrant.firstName,
          lastName: primaryRegistrant.lastName,
          email: primaryRegistrant.email.toLowerCase(),
          phoneNumber: formattedPhone,
          city: primaryRegistrant.city,
          age: parseInt(primaryRegistrant.age.toString()),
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
          age: parseInt(member.age.toString()),
        })),
      };
    } else {
      // Ticket registration payload when tickets are selected
      payload = {
        // Selected workshop dates: ${primaryRegistrant.selectedDates?.join(', ') || 'None'}
        eventUuid: getEventUuid(),
        registrationFormat: 'in_person',
        currency: 'usd',
        promocode: (() => {
          // Check if family pass is selected
          const hasFamilyPass =
            selectedAddons.some((addon) => {
              const addonData = addons.find((a) => a.id === addon.addonId);
              return addonData && addonData.title.toLowerCase().includes('family');
            }) ||
            (selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family'));

          // If family pass is selected, always use 'family-pass', otherwise use user's promo code
          return hasFamilyPass ? 'family-pass' : primaryRegistrant.promoCode || '';
        })(),
        contactInformation: {
          firstName: primaryRegistrant.firstName,
          lastName: primaryRegistrant.lastName,
          email: primaryRegistrant.email.toLowerCase(),
          phoneNumber: formattedPhone,
          consentToContact: true,
          age: parseInt(primaryRegistrant.age.toString()),
        },
        personalInformation: {
          country: 'United States',
          state: 'Texas',
          city: primaryRegistrant.city,
          zipCode: '75002',
          age: parseInt(primaryRegistrant.age.toString()),
          gender: 'female',
        },
        saveForFutureUse: true,
        qrCodeCheckinQuantity: (() => {
          // Check if this is All 11 Day Pass (Adult or Kids)
          const isAll11DayPass =
            selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');
          return isAll11DayPass ? 11 : calculateDays(primaryRegistrant.startDate, primaryRegistrant.endDate);
        })(),
        discoveryMethod: '',
        additionalInformation: {
          arrivalDate: primaryRegistrant.startDate || new Date().toISOString().split('T')[0],
          arrivalTime: '00:00:00',
          departureDate: primaryRegistrant.endDate || new Date().toISOString().split('T')[0],
          departureTime: '00:00:00',
        },
        comment: (() => {
          const paymentSummaryParts = [];

          // Helper function to format dates
          const formatDates = (startDate: string, endDate: string) => {
            if (!startDate || !endDate) return '';

            const start = new Date(startDate + 'T00:00:00');
            const end = new Date(endDate + 'T00:00:00');

            if (startDate === endDate) {
              return start.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              });
            } else {
              const startFormatted = start.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              });
              const endFormatted = end.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              });
              return `${startFormatted}, ${endFormatted}`;
            }
          };

          // Helper function to calculate days
          const calculateDays = (startDate: string, endDate: string) => {
            if (!startDate || !endDate) return 1;
            const start = new Date(startDate + 'T00:00:00');
            const end = new Date(endDate + 'T00:00:00');
            return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
          };

          // Check if this is All 11 Day Pass
          const isAll11DayPass =
            selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');

          if (isAll11DayPass) {
            // All 11 Day Pass summary
            paymentSummaryParts.push(selectedBaseTicket.ticketName);

            // Add dandiya sticks if any
            const dandiyaAddons = selectedAddons.filter((addon) => {
              const addonData = addons.find((a) => a.id === addon.addonId);
              return addonData && addonData.title.toLowerCase().includes('dandiya');
            });

            if (dandiyaAddons.length > 0) {
              const totalDandiyaCount = dandiyaAddons.reduce((sum, addon) => sum + addon.quantity, 0);
              paymentSummaryParts.push(`${totalDandiyaCount} dandiya stick${totalDandiyaCount > 1 ? 's' : ''}`);
            }
          } else {
            // Regular ticket summary

            // Count adults and kids based on actual ticket selection
            // Use the same logic as addon processing
            const isKidPass = selectedBaseTicket?.ticketName.toLowerCase().includes('kid');

            // Check if Day Pass is selected (from addons) - same logic as addon processing
            const hasDayPass = selectedAddons.some((addon) => {
              const addonData = addons.find((a) => a.id === addon.addonId);
              return (
                addonData &&
                (addonData.title.toLowerCase().includes('adult') || addonData.title.toLowerCase().includes('kid')) &&
                !addonData.title.toLowerCase().includes('all 11 day pass')
              );
            });

            let adultCount;
            if (hasDayPass) {
              // Check if both adults and kids are selected for Day Pass
              const hasAdultsInDayPass = selectedAddons.some((addon) => {
                const addonData = addons.find((a) => a.id === addon.addonId);
                return (
                  addonData &&
                  addonData.title.toLowerCase().includes('adult') &&
                  !addonData.title.toLowerCase().includes('all 11 day pass')
                );
              });
              const hasKidsInDayPass = selectedAddons.some((addon) => {
                const addonData = addons.find((a) => a.id === addon.addonId);
                return (
                  addonData &&
                  (addonData.title.toLowerCase().includes('kid') || addonData.title.toLowerCase().includes('kids')) &&
                  !addonData.title.toLowerCase().includes('all 11 day pass')
                );
              });

              if (hasAdultsInDayPass && hasKidsInDayPass) {
                adultCount = 1 + familyMembers.length; // When both are selected, primary + family members are adults
              } else if (hasKidsInDayPass) {
                adultCount = familyMembers.length; // Only kids selected, primary is kid
              } else if (hasAdultsInDayPass) {
                adultCount = 1 + familyMembers.length; // Only adults selected
              } else {
                adultCount = isKidPass ? familyMembers.length : 1 + familyMembers.length;
              }
            } else {
              adultCount = isKidPass ? familyMembers.length : 1 + familyMembers.length;
            }
            const kidsCount = kidsForms.length; // Kids forms are kids

            const totalDays = calculateDays(primaryRegistrant.startDate, primaryRegistrant.endDate);
            const formattedDates = formatDates(primaryRegistrant.startDate, primaryRegistrant.endDate);

            // Add adult tickets if any
            if (adultCount > 0) {
              paymentSummaryParts.push(
                `${adultCount} adult ticket${adultCount > 1 ? 's' : ''} x ${totalDays} day${totalDays > 1 ? 's' : ''} on ${formattedDates}`,
              );
            }

            // Check if this is a kid-only selection (kid main ticket with no adult addons)
            const isKidsMainTicket =
              selectedBaseTicket &&
              (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
                selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
                selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid');

            const hasAdultAddons = selectedAddons.some((addon) => {
              const addonData = addons.find((a) => a.id === addon.addonId);
              return addonData && addonData.title.toLowerCase().includes('adult');
            });

            const isKidOnly = isKidsMainTicket && !hasAdultAddons;

            // Add kids tickets if any - use same logic as addon processing
            if (kidsCount > 0 || isKidOnly) {
              if (isKidOnly) {
                // For kid-only selections, use the actual quantity from addons
                const kidsAddons = selectedAddons.filter((addon) => {
                  const addonData = addons.find((a) => a.id === addon.addonId);
                  return (
                    addonData &&
                    (addonData.title.toLowerCase().includes('kids') ||
                      addonData.title.toLowerCase().includes('child') ||
                      addonData.title.toLowerCase().trim() === 'kid')
                  );
                });

                let totalKidsQuantity = 0;
                kidsAddons.forEach((addon) => {
                  totalKidsQuantity += addon.quantity;
                });

                paymentSummaryParts.push(
                  `${totalKidsQuantity} kids ticket${totalKidsQuantity > 1 ? 's' : ''} x ${totalDays} day${totalDays > 1 ? 's' : ''} on ${formattedDates}`,
                );
              } else {
                // For other cases, use the existing logic
                paymentSummaryParts.push(
                  `${kidsCount} kids ticket${kidsCount > 1 ? 's' : ''} x ${totalDays} day${totalDays > 1 ? 's' : ''} on ${formattedDates}`,
                );
              }
            }

            // Add other addons (dandiya sticks, etc.)
            selectedAddons.forEach((addon) => {
              const addonData = addons.find((a) => a.id === addon.addonId);
              if (addonData) {
                const addonName = addonData.title.toLowerCase();

                // Skip adult/kids addons as they're already covered above
                if (addonName.includes('adult') || addonName.includes('kid')) {
                  return;
                }

                // Add other addons
                if (addonName.includes('dandiya')) {
                  paymentSummaryParts.push(`${addon.quantity} dandiya stick${addon.quantity > 1 ? 's' : ''}`);
                } else {
                  paymentSummaryParts.push(`${addon.quantity} ${addonData.title.toLowerCase()}`);
                }
              }
            });
          }

          // Add Garba Workshop dates if selected
          if (primaryRegistrant.selectedDates && primaryRegistrant.selectedDates.length > 0) {
            const formattedWorkshopDates = primaryRegistrant.selectedDates
              .map((date) => {
                const dateObj = new Date(date + 'T00:00:00');
                return dateObj.toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                });
              })
              .join(', ');
            paymentSummaryParts.push(`Garba Workshop on ${formattedWorkshopDates}`);
          }

          // Add Garba Attendance info
          const garbaAttendance = [];
          if (primaryRegistrant.kidsGarba) {
            garbaAttendance.push('Kids Garba: Yes');
          }
          if (primaryRegistrant.youthGarba) {
            garbaAttendance.push('Youth Garba: Yes');
          }
          if (garbaAttendance.length > 0) {
            paymentSummaryParts.push(garbaAttendance.join(', '));
          }

          return paymentSummaryParts.join(' | ');
        })(),
        ticketType: (() => {
          // Check if Day Pass is selected (from addons) - this takes precedence over base tickets
          const hasDayPass = selectedAddons.some((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            return (
              addonData &&
              (addonData.title.toLowerCase().includes('adult') || addonData.title.toLowerCase().includes('kid')) &&
              !addonData.title.toLowerCase().includes('all 11 day pass')
            );
          });

          if (hasDayPass) {
            // Check if both adults and kids are selected for Day Pass
            const hasAdultsInDayPass = selectedAddons.some((addon) => {
              const addonData = addons.find((a) => a.id === addon.addonId);
              return (
                addonData &&
                addonData.title.toLowerCase().includes('adult') &&
                !addonData.title.toLowerCase().includes('all 11 day pass')
              );
            });
            const hasKidsInDayPass = selectedAddons.some((addon) => {
              const addonData = addons.find((a) => a.id === addon.addonId);
              return (
                addonData &&
                (addonData.title.toLowerCase().includes('kid') || addonData.title.toLowerCase().includes('kids')) &&
                !addonData.title.toLowerCase().includes('all 11 day pass')
              );
            });

            if (hasAdultsInDayPass && hasKidsInDayPass) {
              return 'Adult'; // When both are selected, use Adult as main ticket type
            } else if (hasKidsInDayPass) {
              return 'Kid';
            } else if (hasAdultsInDayPass) {
              return 'Adult';
            }
          }

          // Check if the main ticket is a family pass
          if (selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family')) {
            return 'Family Pass';
          }

          // Check if both All 11 Day Pass Adult and Kids tickets are selected
          if (
            selectedBaseTicket &&
            selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass') &&
            all11DayPassCheckboxes.adult &&
            all11DayPassCheckboxes.kids
          ) {
            return 'All 11 Day Pass - Adult'; // When both are selected, use Adult as main ticket type
          }

          // Check if the main ticket is "All 11 Day Pass - Kids"
          if (
            selectedBaseTicket &&
            selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass') &&
            (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
              selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid')
          ) {
            return 'All 11 Day Pass - Kids';
          }

          // Check if the main ticket is "All 11 Day Pass - Adult"
          if (
            selectedBaseTicket &&
            selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass') &&
            selectedBaseTicket.ticketName.toLowerCase().includes('adult')
          ) {
            return 'All 11 Day Pass - Adult';
          }

          // If both kids and adults are selected, prioritize Adult as the main ticket type
          const hasAdults =
            familyMembers.length > 0 ||
            (selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('adult'));
          const hasKids =
            kidsForms.length > 0 ||
            (selectedBaseTicket &&
              (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
                selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
                selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid'));

          if (hasAdults && hasKids) {
            return 'Adult'; // When both are selected, use Adult as main ticket type
          }

          // Check if the main ticket is Garba Workshop (only if no Day Pass is selected)
          if (selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('garba workshop')) {
            return 'Garba Workshop';
          }

          // Check if the main ticket is a kid ticket and return "Kid"
          if (
            selectedBaseTicket &&
            (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
              selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid')
          ) {
            return 'Kid';
          }

          return selectedBaseTicket ? selectedBaseTicket.ticketName : '';
        })(),
        familyMembers: (() => {
          const allMembers: Array<{
            firstName: string;
            lastName: string;
            email: string;
            age: number;
            gender: string;
            ticketType: string;
          }> = [];

          // Add family members (adult tickets or Garba Workshop tickets)
          familyMembers.forEach((member) => {
            // Check if this is for Garba Workshop
            const isGarbaWorkshop =
              selectedBaseTicket &&
              (selectedBaseTicket.ticketName.toLowerCase().includes('garba workshop') ||
                selectedBaseTicket.ticketName.toLowerCase().includes('workshop'));

            // Check if this is for All 11 Day Pass
            const isAll11DayPass =
              selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');

            // Determine ticketType
            let ticketType = 'Adult'; // default
            if (isGarbaWorkshop) {
              ticketType = 'Garba Workshop';
            } else if (isAll11DayPass) {
              // For All 11 Day Pass, determine ticket type based on member ID
              if (member.id.includes('all11daypass-adult')) {
                ticketType = 'All 11 Day Pass - Adult';
              } else if (member.id.includes('all11daypass-kids')) {
                ticketType = 'All 11 Day Pass - Kids';
              } else {
                // Fallback: check if both adult and kids are selected
                if (all11DayPassCheckboxes.adult && all11DayPassCheckboxes.kids) {
                  // If both are selected, determine based on age (adult if 18+, kids if under 18)
                  ticketType = member.age >= 18 ? 'All 11 Day Pass - Adult' : 'All 11 Day Pass - Kids';
                } else if (all11DayPassCheckboxes.adult) {
                  ticketType = 'All 11 Day Pass - Adult';
                } else if (all11DayPassCheckboxes.kids) {
                  ticketType = 'All 11 Day Pass - Kids';
                }
              }
            }

            allMembers.push({
              firstName: member.firstName,
              lastName: member.lastName,
              email: member.email.toLowerCase(),
              age: parseInt(member.age.toString()),
              gender: 'male',
              ticketType: ticketType,
            });
          });

          // Add kids forms (kids tickets)
          kidsForms.forEach((form) => {
            // Determine ticketType for kids
            let kidsTicketType = 'Kid'; // default to Kid for kids pass tickets
            if (selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family')) {
              kidsTicketType = 'Kid';
            } else if (selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass')) {
              // For All 11 Day Pass, determine ticket type based on form ID or checkbox state
              if (form.id.includes('all11daypass-kids')) {
                kidsTicketType = 'All 11 Day Pass - Kids';
              } else if (all11DayPassCheckboxes.adult && all11DayPassCheckboxes.kids) {
                // If both are selected, kids forms should be All 11 Day Pass - Kids
                kidsTicketType = 'All 11 Day Pass - Kids';
              } else if (all11DayPassCheckboxes.kids) {
                kidsTicketType = 'All 11 Day Pass - Kids';
              }
            }

            allMembers.push({
              firstName: form.firstName,
              lastName: form.lastName,
              email: primaryRegistrant.email.toLowerCase(), // Use parent/adult email for kids
              age: form.age,
              gender: 'male',
              ticketType: kidsTicketType,
            });
          });

          return allMembers;
        })(),
        eventAddons: (() => {
          const addonItems: Array<{
            eventAddonId: number;
            quantity: number;
            usdPrice: number;
            note?: string;
          }> = [];

          // Calculate number of days for quantity
          const totalDays = calculateDays(primaryRegistrant.startDate, primaryRegistrant.endDate);
          const baseDays = 1;
          const additionalDays = totalDays - baseDays;

          // Count adults and kids from family members and kids forms
          // For kids main ticket, primary registrant is not counted as adult
          const isKidsMainTicket =
            selectedBaseTicket &&
            (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
              selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid') &&
            !selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');

          // Calculate adult and kids count based on selected addons (same logic as ticketType)
          const isKidPass = selectedBaseTicket?.ticketName.toLowerCase().includes('kid');

          // Check if Day Pass is selected (from addons) - same logic as ticketType
          const hasDayPass = selectedAddons.some((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            return (
              addonData &&
              (addonData.title.toLowerCase().includes('adult') || addonData.title.toLowerCase().includes('kid')) &&
              !addonData.title.toLowerCase().includes('all 11 day pass')
            );
          });

          let adultCount;
          if (hasDayPass) {
            // Check if both adults and kids are selected for Day Pass
            const hasAdultsInDayPass = selectedAddons.some((addon) => {
              const addonData = addons.find((a) => a.id === addon.addonId);
              return (
                addonData &&
                addonData.title.toLowerCase().includes('adult') &&
                !addonData.title.toLowerCase().includes('all 11 day pass')
              );
            });
            const hasKidsInDayPass = selectedAddons.some((addon) => {
              const addonData = addons.find((a) => a.id === addon.addonId);
              return (
                addonData &&
                (addonData.title.toLowerCase().includes('kid') || addonData.title.toLowerCase().includes('kids')) &&
                !addonData.title.toLowerCase().includes('all 11 day pass')
              );
            });

            if (hasAdultsInDayPass && hasKidsInDayPass) {
              adultCount = 1 + familyMembers.length; // When both are selected, primary + family members are adults
            } else if (hasKidsInDayPass) {
              adultCount = familyMembers.length; // Only kids selected, primary is kid
            } else if (hasAdultsInDayPass) {
              adultCount = 1 + familyMembers.length; // Only adults selected
            } else {
              adultCount = isKidPass ? familyMembers.length : 1 + familyMembers.length;
            }
          } else {
            adultCount = isKidPass ? familyMembers.length : 1 + familyMembers.length;
          }
          const kidsCount = kidsForms.length; // Kids forms are kids

          // Check if both adults and kids are selected (regardless of main ticket type)
          const hasBothAdultsAndKids = adultCount > 0 && kidsCount > 0;

          if (selectedBaseTicket) {
            const isAll10DayPass = selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');
            const isAdultMainTicket = selectedBaseTicket.ticketName.toLowerCase().includes('adult') && !isAll10DayPass;

            if (isAll10DayPass) {
              // For All 11 Day Pass tickets, don't add any Adult or Kid addons
              // Only add dandiya addons if they are selected (exclude workshops)
            } else if (selectedBaseTicket.ticketName.toLowerCase().includes('family')) {
              // Family pass logic - only add adult addons and dandiya addons (exclude workshops)

              // Adults: Get addons for additional days only (base day is covered by family pass)
              if (additionalDays > 0 && adultCount > 0) {
                const adultAddon = addons.find((a) => a.title.toLowerCase().includes('adult'));
                if (adultAddon) {
                  const adultAddonQuantity = adultCount * additionalDays;
                  addonItems.push({
                    eventAddonId: adultAddon.id,
                    quantity: adultAddonQuantity,
                    usdPrice: parseFloat(adultAddon.usdPrice),
                    note: `${adultCount} adults × ${additionalDays} additional days = ${adultAddonQuantity}`,
                  });
                }
              }

              // Note: Dandiya addons are handled in the main addon processing loop below
              // to avoid duplication
            } else if (hasBothAdultsAndKids) {
              // When both adults and kids are selected, prioritize Adult as main ticket type

              // Adults: Get addons for additional days only (base day is covered by base ticket)
              if (totalDays > 1 && adultCount > 0) {
                const adultAddon = addons.find((a) => a.title.toLowerCase().includes('adult'));
                if (adultAddon) {
                  const adultAddonQuantity = adultCount * (totalDays - 1);
                  addonItems.push({
                    eventAddonId: adultAddon.id,
                    quantity: adultAddonQuantity,
                    usdPrice: parseFloat(adultAddon.usdPrice),
                    note: `${adultCount} adults × ${totalDays - 1} additional days = ${adultAddonQuantity}`,
                  });
                }
              }

              // Kids: Get addons for ALL days (no base ticket for kids) - only if more than 1 day
              if (totalDays > 1 && kidsCount > 0) {
                const kidsAddon = addons.find(
                  (a) =>
                    a.title.toLowerCase().includes('kids') ||
                    a.title.toLowerCase().includes('child') ||
                    a.title.toLowerCase().trim() === 'kid',
                );
                if (kidsAddon) {
                  const kidsAddonQuantity = kidsCount * (totalDays - 1);
                  addonItems.push({
                    eventAddonId: kidsAddon.id,
                    quantity: kidsAddonQuantity,
                    usdPrice: parseFloat(kidsAddon.usdPrice),
                    note: `${kidsCount} kids × ${totalDays - 1} additional days = ${kidsAddonQuantity}`,
                  });
                }
              }

              // Note: Dandiya addons are handled in the main addon processing loop below
              // to avoid duplication
            } else if (isAdultMainTicket) {
              // Adult main ticket logic

              // Adults: Get addons for additional days only (base day is covered by base ticket)
              if (additionalDays > 0 && adultCount >= 0) {
                const adultAddon = addons.find((a) => a.title.toLowerCase().includes('adult'));
                if (adultAddon) {
                  const adultAddonQuantity = adultCount * additionalDays;
                  addonItems.push({
                    eventAddonId: adultAddon.id,
                    quantity: adultAddonQuantity,
                    usdPrice: parseFloat(adultAddon.usdPrice),
                    note: `${adultCount} adults × ${additionalDays} additional days = ${adultAddonQuantity}`,
                  });
                }
              }

              // Kids: Get addons for ALL days (no base ticket for kids)
              if (kidsCount > 0) {
                const kidsAddon = addons.find(
                  (a) =>
                    a.title.toLowerCase().includes('kids') ||
                    a.title.toLowerCase().includes('child') ||
                    a.title.toLowerCase().trim() === 'kid',
                );
                if (kidsAddon) {
                  const kidsAddonQuantity = kidsCount * totalDays;
                  addonItems.push({
                    eventAddonId: kidsAddon.id,
                    quantity: kidsAddonQuantity,
                    usdPrice: parseFloat(kidsAddon.usdPrice),
                    note: `${kidsCount} kids × ${totalDays} full days = ${kidsAddonQuantity}`,
                  });
                }
              }

              // Note: Dandiya addons are handled in the main addon processing loop below
              // to avoid duplication
            } else if (isKidsMainTicket) {
              // Kids main ticket logic - only add kids addons for full days

              // Kids: Get addons for additional days only (base day is covered by base ticket)
              if (kidsCount > 0 || (isKidsMainTicket && selectedAddons.length > 0)) {
                const kidsAddon = addons.find(
                  (a) =>
                    a.title.toLowerCase().includes('kids') ||
                    a.title.toLowerCase().includes('child') ||
                    a.title.toLowerCase().trim() === 'kid',
                );
                if (kidsAddon) {
                  // Check if this is a kid-only selection
                  const hasAdultAddons = selectedAddons.some((addon) => {
                    const addonData = addons.find((a) => a.id === addon.addonId);
                    return addonData && addonData.title.toLowerCase().includes('adult');
                  });

                  const isKidOnly = isKidsMainTicket && !hasAdultAddons;

                  if (isKidOnly) {
                    // For kid-only selections, use quantity * (days - 1)
                    const kidsAddons = selectedAddons.filter((addon) => {
                      const addonData = addons.find((a) => a.id === addon.addonId);
                      return (
                        addonData &&
                        (addonData.title.toLowerCase().includes('kids') ||
                          addonData.title.toLowerCase().includes('child') ||
                          addonData.title.toLowerCase().trim() === 'kid')
                      );
                    });

                    let totalKidsQuantity = 0;
                    kidsAddons.forEach((addon) => {
                      totalKidsQuantity += addon.quantity;
                    });

                    const kidsAddonQuantity = totalKidsQuantity * (totalDays - 1);

                    // Only add addon if quantity is greater than 0
                    if (kidsAddonQuantity > 0) {
                      addonItems.push({
                        eventAddonId: kidsAddon.id,
                        quantity: kidsAddonQuantity,
                        usdPrice: parseFloat(kidsAddon.usdPrice),
                        note: `${totalKidsQuantity} kids × ${totalDays - 1} additional days = ${kidsAddonQuantity}`,
                      });
                    }
                  } else {
                    // For other cases, use existing logic
                    const kidsAddonQuantity = kidsForms.length * totalDays;
                    addonItems.push({
                      eventAddonId: kidsAddon.id,
                      quantity: kidsAddonQuantity,
                      usdPrice: parseFloat(kidsAddon.usdPrice),
                      note: `${kidsForms.length} kids × ${totalDays} full days = ${kidsAddonQuantity}`,
                    });
                  }
                }
              }

              // Note: Dandiya addons are handled in the main addon processing loop below
              // to avoid duplication

              // Auto-create kids forms when Kids is main ticket
              if (kidsCount === 0) {
                const newKidsForms: KidsForm[] = [];
                // Create at least 1 kids form
                newKidsForms.push({
                  id: `kids-${Date.now()}-0`,
                  firstName: '',
                  lastName: '',
                  age: 10,
                });
                setKidsForms(newKidsForms);
              }
            } else {
              // Family pass or other ticket types - use original logic
              const matchingAddon = addons.find(
                (a) => a.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase(),
              );
              if (matchingAddon) {
                const baseQuantity = selectedAddons.find((addon) => addon.addonId === matchingAddon.id)?.quantity || 1;

                // Check if this is a family pass
                const isFamilyPass = matchingAddon.title.toLowerCase().includes('family');

                if (isFamilyPass && totalDays > 1) {
                  // For family pass with 2+ days, add adult addons for additional days
                  const adultAddon = addons.find((a) => a.title.toLowerCase().includes('adult'));
                  if (adultAddon) {
                    const additionalDays = totalDays; // Subtract 1 for the base day covered by family pass
                    const adultAddonQuantity = adultCount * additionalDays;
                    addonItems.push({
                      eventAddonId: adultAddon.id,
                      quantity: adultAddonQuantity,
                      usdPrice: parseFloat(adultAddon.usdPrice),
                      note: `${adultCount} adults × ${additionalDays} additional days = ${adultAddonQuantity}`,
                    });
                  }
                }

                // Check if this is an adult or kids ticket
                const isAdultTicket = matchingAddon.title.toLowerCase().includes('adult');
                const isKidsTicket =
                  matchingAddon.title.toLowerCase().includes('kids') ||
                  matchingAddon.title.toLowerCase().includes('child') ||
                  matchingAddon.title.toLowerCase().trim() === 'kid';

                // Check if this is a Garba Workshop ticket
                const isGarbaWorkshopTicket =
                  matchingAddon.title.toLowerCase().includes('garba workshop') ||
                  matchingAddon.title.toLowerCase().includes('workshop');

                // Check if the main ticket is a kids ticket
                const isKidsMainTicket =
                  selectedBaseTicket &&
                  (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
                    selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
                    selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid');

                // Calculate quantity based on ticket type
                let finalQuantity = baseQuantity;
                if (isGarbaWorkshopTicket) {
                  // For Garba Workshop base ticket: only add if more than 1 date is checked
                  const numberOfCheckedDates = primaryRegistrant.selectedDates?.length || 0;

                  // Only add base ticket if more than 1 date is checked
                  if (numberOfCheckedDates > 1) {
                    // For Garba Workshop base ticket: use same logic as Kids main tickets
                    // Don't multiply by days (similar to how Kids main tickets work)
                    finalQuantity = baseQuantity;
                    addonItems.push({
                      eventAddonId: matchingAddon.id,
                      quantity: finalQuantity,
                      usdPrice: parseFloat(matchingAddon.usdPrice),
                    });
                  } else {
                    return;
                  }
                  // Don't add the base ticket again below for garba workshop
                } else if (isAdultTicket || (isKidsTicket && !isKidsMainTicket)) {
                  finalQuantity = baseQuantity * totalDays;
                } else if (isKidsTicket && isKidsMainTicket) {
                  // For kids main tickets, don't multiply by days
                  finalQuantity = baseQuantity;
                }

                addonItems.push({
                  eventAddonId: matchingAddon.id,
                  quantity: finalQuantity,
                  usdPrice: parseFloat(matchingAddon.usdPrice),
                });
              }
            }
          }

          // Handle any additional selected addons that aren't base tickets
          // For All 11 Day Pass tickets, only allow dandiya addons (exclude workshops)
          // For other tickets, use the existing logic
          const isAll10DayPass =
            selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');
          const isAdultMainTicket =
            selectedBaseTicket &&
            selectedBaseTicket.ticketName.toLowerCase().includes('adult') &&
            !selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');
          const isFamilyMainTicket =
            selectedBaseTicket &&
            selectedBaseTicket.ticketName.toLowerCase().includes('family') &&
            !selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');

          const shouldProcessAddons =
            !selectedBaseTicket || // No base ticket selected
            isAll10DayPass || // All 10 Day Pass selected (allow workshop/dandiya)
            isFamilyMainTicket || // Family pass selected (allow dandiya addons)
            isAdultMainTicket || // Adult pass selected (allow dandiya addons)
            isKidsMainTicket || // Kids pass selected (allow dandiya addons)
            (!hasBothAdultsAndKids && !isAdultMainTicket && !isKidsMainTicket) || // Only process addons for non-adult/kids main tickets and not when both are selected
            (isKidsMainTicket &&
              selectedAddons.some((addon) => {
                const addonData = addons.find((a) => a.id === addon.addonId);
                return (
                  addonData &&
                  (addonData.title.toLowerCase().includes('workshop') ||
                    addonData.title.toLowerCase().includes('dandiya') ||
                    addonData.title.toLowerCase().includes('garba'))
                );
              })); // Allow workshop/dandiya addons for kids main tickets

          if (shouldProcessAddons) {
            selectedAddons.forEach((selectedTicket) => {
              const ticket = addons.find((t) => t.id === selectedTicket.addonId);
              if (ticket && selectedBaseTicket) {
                if (ticket.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase()) {
                  return; // Skip if this is the base ticket
                }
              }

              if (ticket) {
                // For All 11 Day Pass tickets, only allow dandiya addons (exclude workshops)
                if (isAll10DayPass) {
                  const isDandiyaOnly =
                    (ticket.title.toLowerCase().includes('dandiya') || ticket.title.toLowerCase().includes('garba')) &&
                    !ticket.title.toLowerCase().includes('workshop');

                  if (!isDandiyaOnly) {
                    return; // Skip Adult/Kid/Workshop addons for All 11 Day Pass
                  }
                }

                // For kids main tickets, only allow dandiya addons (exclude workshops and adult/kid addons)
                if (isKidsMainTicket) {
                  const isDandiyaOnly =
                    (ticket.title.toLowerCase().includes('dandiya') || ticket.title.toLowerCase().includes('garba')) &&
                    !ticket.title.toLowerCase().includes('workshop');

                  if (!isDandiyaOnly) {
                    return; // Skip Adult/Kid/Workshop addons for kids main tickets
                  }
                }

                // For family main tickets, only allow dandiya addons (exclude workshops and adult/kid addons)
                if (isFamilyMainTicket) {
                  const isDandiyaOnly =
                    (ticket.title.toLowerCase().includes('dandiya') || ticket.title.toLowerCase().includes('garba')) &&
                    !ticket.title.toLowerCase().includes('workshop');

                  if (!isDandiyaOnly) {
                    return; // Skip Adult/Kid/Workshop addons for family main tickets
                  }
                }

                // For adult main tickets, only allow dandiya addons (exclude workshops and adult/kid addons)
                if (isAdultMainTicket) {
                  const isDandiyaOnly =
                    (ticket.title.toLowerCase().includes('dandiya') || ticket.title.toLowerCase().includes('garba')) &&
                    !ticket.title.toLowerCase().includes('workshop');

                  if (!isDandiyaOnly) {
                    return; // Skip Adult/Kid/Workshop addons for adult main tickets
                  }
                }
                // Check if this is an adult or kids ticket
                const isAdultTicket = ticket.title.toLowerCase().includes('adult');
                const isKidsTicket =
                  ticket.title.toLowerCase().includes('kids') ||
                  ticket.title.toLowerCase().includes('child') ||
                  ticket.title.toLowerCase().trim() === 'kid';

                // Check if this is a Garba Workshop addon
                const isGarbaWorkshopAddon =
                  ticket.title.toLowerCase().includes('garba workshop') ||
                  ticket.title.toLowerCase().includes('workshop');

                // Calculate quantity based on ticket type
                let finalQuantity = selectedTicket.quantity;
                if (isAdultTicket || isKidsTicket) {
                  finalQuantity = selectedTicket.quantity * totalDays;
                } else if (isGarbaWorkshopAddon) {
                  // For Garba Workshop addons: only add if more than 1 date is checked
                  const numberOfCheckedDates = primaryRegistrant.selectedDates?.length || 0;

                  // Only add addon if more than 1 date is checked
                  if (numberOfCheckedDates > 1) {
                    // Use same logic as Kids: quantity * numberOfCheckedDates
                    finalQuantity = selectedTicket.quantity * numberOfCheckedDates;
                    addonItems.push({
                      eventAddonId: selectedTicket.addonId,
                      quantity: finalQuantity,
                      usdPrice: parseFloat(ticket.usdPrice),
                    });
                  }
                  // Skip adding the addon again below for garba workshop
                  return;
                }

                // Add non-garba workshop addons
                if (!isGarbaWorkshopAddon) {
                  addonItems.push({
                    eventAddonId: selectedTicket.addonId,
                    quantity: finalQuantity,
                    usdPrice: parseFloat(ticket.usdPrice),
                  });
                }
              }
            });
          }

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

          // Count adults and kids based on actual ticket selection
          let adultCount = 0;
          let kidsCount = 0;

          // Check if kids tickets are selected as addons
          const kidsAddons = selectedAddons.filter((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            return (
              addonData &&
              (addonData.title.toLowerCase().includes('kids') ||
                addonData.title.toLowerCase().includes('child') ||
                addonData.title.toLowerCase().trim() === 'kid')
            );
          });

          // Check if primary registrant is counted as adult or kid based on ticket selection
          const isKidsMainTicket =
            selectedBaseTicket &&
            (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
              selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
              selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid') &&
            !selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');

          // Count based on actual ticket selection
          if (isKidsMainTicket) {
            // Kids main ticket: primary registrant is a kid, family members are adults
            kidsCount = 1 + kidsForms.length; // Primary registrant + kids forms
            adultCount = familyMembers.length; // Only family members are adults
          } else if (kidsAddons.length > 0 && familyMembers.length === 0) {
            // Kids addons selected and no family members: primary registrant is a kid
            kidsCount = kidsForms.length; // Only kids forms (primary registrant is already included)
            adultCount = 0; // No adults
          } else {
            // Adult main ticket or other: primary registrant is an adult
            adultCount = 1 + familyMembers.length; // Primary registrant + family members
            kidsCount = kidsForms.length; // Only kids forms are kids
          }

          // Add base ticket as a subevent
          if (selectedBaseTicket) {
            const isAll10DayPass = selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');
            const isAdultMainTicket = selectedBaseTicket.ticketName.toLowerCase().includes('adult') && !isAll10DayPass;
            const isKidsMainTicket =
              (selectedBaseTicket.ticketName.toLowerCase().includes('kids') ||
                selectedBaseTicket.ticketName.toLowerCase().includes('child') ||
                selectedBaseTicket.ticketName.toLowerCase().trim() === 'kid') &&
              !isAll10DayPass;

            // Check if both adults and kids are selected (regardless of main ticket type)
            const hasBothAdultsAndKids = adultCount > 0 && kidsCount > 0;

            if (isAll10DayPass) {
              // For All 10 Day Pass tickets, don't add Adult or Kid subevents
              // The All 10 Day Pass ticket itself covers everything
            } else if (hasBothAdultsAndKids) {
              // When both adults and kids are selected, prioritize Adult as main ticket type
              // Add Adult subevent with adult count
              if (adultCount > 0) {
                const adultAddon = addons.find((a) => a.title.toLowerCase().includes('adult'));
                if (adultAddon) {
                  subeventItems.push({
                    id: adultAddon.id,
                    name: 'Adult',
                    startDate: primaryRegistrant.startDate
                      ? new Date(primaryRegistrant.startDate).toISOString()
                      : new Date().toISOString(),
                    endDate: primaryRegistrant.endDate
                      ? new Date(primaryRegistrant.endDate).toISOString()
                      : new Date().toISOString(),
                    description: `Registration for Adult - Quantity: ${adultCount}`,
                  });
                }
              }
              // Add Kids subevent with kids count
              if (kidsCount > 0) {
                const kidsAddon = addons.find(
                  (a) =>
                    a.title.toLowerCase().includes('kids') ||
                    a.title.toLowerCase().includes('child') ||
                    a.title.toLowerCase().trim() === 'kid',
                );
                if (kidsAddon) {
                  subeventItems.push({
                    id: kidsAddon.id,
                    name:
                      selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family')
                        ? 'Kid'
                        : 'Kids',
                    startDate: primaryRegistrant.startDate
                      ? new Date(primaryRegistrant.startDate).toISOString()
                      : new Date().toISOString(),
                    endDate: primaryRegistrant.endDate
                      ? new Date(primaryRegistrant.endDate).toISOString()
                      : new Date().toISOString(),
                    description: `Registration for ${selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family') ? 'Kid' : 'Kids'} - Quantity: ${kidsCount}`,
                  });
                }
              }
            } else if (isAdultMainTicket) {
              // Adult main ticket: Only adults get base tickets
              if (adultCount > 0) {
                const adultAddon = addons.find((a) => a.title.toLowerCase().includes('adult'));
                if (adultAddon) {
                  subeventItems.push({
                    id: adultAddon.id,
                    name: 'Adult Ticket',
                    startDate: primaryRegistrant.startDate
                      ? new Date(primaryRegistrant.startDate).toISOString()
                      : new Date().toISOString(),
                    endDate: primaryRegistrant.endDate
                      ? new Date(primaryRegistrant.endDate).toISOString()
                      : new Date().toISOString(),
                    description: 'Registration for adult ticket',
                  });
                }
              }
              // Don't add kids subevent when Adult is main ticket
            } else if (isKidsMainTicket) {
              // Kids main ticket: Only kids get base tickets
              if (kidsCount > 0) {
                const kidsAddon = addons.find(
                  (a) =>
                    a.title.toLowerCase().includes('kids') ||
                    a.title.toLowerCase().includes('child') ||
                    a.title.toLowerCase().trim() === 'kid',
                );
                if (kidsAddon) {
                  subeventItems.push({
                    id: kidsAddon.id,
                    name:
                      selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family')
                        ? 'Kid'
                        : 'Kids',
                    startDate: primaryRegistrant.startDate
                      ? new Date(primaryRegistrant.startDate).toISOString()
                      : new Date().toISOString(),
                    endDate: primaryRegistrant.endDate
                      ? new Date(primaryRegistrant.endDate).toISOString()
                      : new Date().toISOString(),
                    description: `Registration for ${selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('family') ? 'Kid' : 'Kids'} - Quantity: ${kidsCount}`,
                  });
                }
              }
              // Don't add adult subevent when Kids is main ticket
            } else {
              // Family pass or other ticket types - use original logic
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
          }

          // Add other addons as subevents - group by ticket type to avoid duplicates
          // For All 11 Day Pass tickets, only allow dandiya addons (exclude workshops)
          // For other tickets, use the existing logic
          const isAll10DayPassForSubevents =
            selectedBaseTicket && selectedBaseTicket.ticketName.toLowerCase().includes('all 11 day pass');
          const shouldProcessSubevents =
            !selectedBaseTicket || // No base ticket selected
            isAll10DayPassForSubevents || // All 11 Day Pass selected (allow dandiya only, exclude workshops)
            (!(adultCount > 0 && kidsCount > 0) && // Don't process if both adults and kids are selected (already handled above)
              !selectedBaseTicket.ticketName.toLowerCase().includes('adult') &&
              !selectedBaseTicket.ticketName.toLowerCase().includes('kids') &&
              !selectedBaseTicket.ticketName.toLowerCase().includes('child') && // Other non-adult/kids tickets
              !(kidsAddons.length > 0 && familyMembers.length === 0)); // Don't process kids addons when only kids are selected (already handled above)

          if (shouldProcessSubevents) {
            // Group addons by type to avoid duplicate subevents
            const addonGroups = new Map<string, { totalQuantity: number; addonId: number; addonTitle: string }>();

            selectedAddons.forEach((selectedTicket) => {
              const ticket = addons.find((t) => t.id === selectedTicket.addonId);
              if (ticket && selectedBaseTicket) {
                if (ticket.title.toLowerCase() === selectedBaseTicket.ticketName.toLowerCase()) {
                  return; // Skip if this is the main ticket type
                }
              }

              if (ticket) {
                // For All 11 Day Pass tickets, only allow dandiya addons (exclude workshops)
                if (isAll10DayPassForSubevents) {
                  const isDandiyaOnly =
                    (ticket.title.toLowerCase().includes('dandiya') || ticket.title.toLowerCase().includes('garba')) &&
                    !ticket.title.toLowerCase().includes('workshop');

                  if (!isDandiyaOnly) {
                    return; // Skip Adult/Kid/Workshop subevents for All 11 Day Pass
                  }
                }

                // Group by ticket title (case-insensitive)
                const groupKey = ticket.title.toLowerCase();
                if (addonGroups.has(groupKey)) {
                  const existing = addonGroups.get(groupKey)!;
                  existing.totalQuantity += selectedTicket.quantity;
                } else {
                  addonGroups.set(groupKey, {
                    totalQuantity: selectedTicket.quantity,
                    addonId: ticket.id,
                    addonTitle: ticket.title,
                  });
                }
              }
            });

            // Create subevents from grouped addons
            addonGroups.forEach((group) => {
              // Check if this is a garba workshop addon
              const isGarbaWorkshop =
                group.addonTitle.toLowerCase().includes('garba workshop') ||
                group.addonTitle.toLowerCase().includes('workshop');

              if (isGarbaWorkshop && primaryRegistrant.selectedDates && primaryRegistrant.selectedDates.length > 0) {
                // Create a subevent for each selected garba workshop date
                primaryRegistrant.selectedDates.forEach((date, index) => {
                  subeventItems.push({
                    id: group.addonId + index, // Make each date subevent unique
                    name: `${group.addonTitle} - ${new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}`,
                    startDate: new Date(date + 'T00:00:00').toISOString(),
                    endDate: new Date(date + 'T00:00:00').toISOString(),
                    description: `Garba Workshop on ${new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })} - Quantity: ${group.totalQuantity}`,
                  });
                });
              } else {
                // Regular addon subevent
                subeventItems.push({
                  id: group.addonId,
                  name: group.addonTitle,
                  startDate: primaryRegistrant.startDate
                    ? new Date(primaryRegistrant.startDate).toISOString()
                    : new Date().toISOString(),
                  endDate: primaryRegistrant.endDate
                    ? new Date(primaryRegistrant.endDate).toISOString()
                    : new Date().toISOString(),
                  description: `Registration for ${group.addonTitle} - Quantity: ${group.totalQuantity}`,
                });
              }
            });
          }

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
      } catch {
        // Ignore parsing errors and use default error message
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
    } catch {
      if (!isForPayment) {
        return { success: true };
      }
      throw new Error('Invalid response format from server');
    }
  };

  // Payment flow functions
  const handleProceedToPayment = async () => {
    setIsSubmitting(true);

    try {
      const data = await createTicketRegistration(true);

      setClientSecret(data.clientSecret as string);
      setTotalAmount(data.totalAmount || null);
      setShowCheckout(true);
      setShowPaymentSummary(false);

      setIsSubmitting(false);
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : 'Technical error. Please try again later.');
      setIsSubmitting(false);
    }
  };

  const handlePaymentSuccess = () => {
    setPaymentSuccess(true);
    setShowCheckout(false);
    setShowPaymentSummary(false);
    setClientSecret(null);
    setTotalAmount(null);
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
      startDate: '',
      endDate: '',
      selectedDates: [],
      age: 18,
      kidsGarba: false,
      youthGarba: false,
    });
    setFamilyMembers([]);
    setKidsForms([]);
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
        comment: (() => {
          const addonDetails = selectedAddons.map((ticket) => `${ticket.addonTitle} x${ticket.quantity}`).join(', ');
          const commentParts = [`Addon Registration - ${addonDetails}`];

          // Check if dandiya tickets are selected and count them
          const dandiyaAddons = selectedAddons.filter((addon) => {
            const addonData = addons.find((a) => a.id === addon.addonId);
            return addonData && addonData.title.toLowerCase().includes('dandiya');
          });

          if (dandiyaAddons.length > 0) {
            const totalDandiyaCount = dandiyaAddons.reduce((sum, addon) => sum + addon.quantity, 0);
            commentParts.push(`Dandiya count: ${totalDandiyaCount}`);
          }

          // Check if garba workshop dates are selected
          if (primaryRegistrant.selectedDates && primaryRegistrant.selectedDates.length > 0) {
            const formattedDates = primaryRegistrant.selectedDates
              .map((date) => {
                // Ensure correct date parsing by adding timezone info
                const dateObj = new Date(date + 'T00:00:00');
                return dateObj.toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                });
              })
              .join(', ');
            commentParts.push(`Garba Workshop dates: ${formattedDates}`);
          }

          // Add Garba Attendance info
          const garbaAttendance = [];
          if (primaryRegistrant.kidsGarba) {
            garbaAttendance.push('Kids Garba: Yes');
          }
          if (primaryRegistrant.youthGarba) {
            garbaAttendance.push('Youth Garba: Yes');
          }
          if (garbaAttendance.length > 0) {
            commentParts.push(garbaAttendance.join(', '));
          }

          // Add promo code if provided
          if (primaryRegistrant.promoCode) {
            commentParts.push(`Promo Code: ${primaryRegistrant.promoCode}`);
          }

          return commentParts.join(' | ');
        })(),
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
    } catch {
      // Silently handle error
    }
  };

  const handleBackToForm = () => {
    setShowPaymentSummary(false);
    setShowCheckout(false);
    setClientSecret(null);
    setTotalAmount(null);
  };

  return (
    <section className="rounded-b-3xl bg-primaryDark py-12 shadow-xl" id="register">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 py-8">
        <h1 className="mb-4 text-center text-5xl font-bold font-marcellus text-white md:text-6xl">
          Join the Celebration!
        </h1>
        <p className="mb-10 text-center text-xl text-white/90 max-w-3xl mx-auto">
          Experience the magic of Navratri Garba with family and friends. Secure your tickets now for an unforgettable
          celebration of dance, music, and joy!
        </p>

        {/* Error/Feedback Display */}
        {feedback && !isSubmitted && (
          <div className="w-full max-w-2xl mx-auto mb-6">
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-red-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                  />
                </svg>
                <p className="text-red-300">{feedback}</p>
              </div>
            </div>
          </div>
        )}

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
            baseTickets={baseTickets}
            getTotalPrice={getTotalPrice}
            getTotalPriceWithDiscount={getTotalPriceWithDiscount}
            totalAmount={totalAmount}
            isSubmitting={isSubmitting}
            onBack={() => setShowPaymentSummary(false)}
            onProceedToPayment={handleProceedToPayment}
            all11DayPassCounters={all11DayPassCounters}
            all11DayPassCheckboxes={all11DayPassCheckboxes}
            promocodeData={promocodeData}
            isPromocodeApplied={isPromocodeApplied}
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
                  amount={totalAmount || getTotalPrice()}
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
            kidsForms={kidsForms}
            validationErrors={validationErrors}
            isSubmitting={isSubmitting}
            onBaseTicketSelection={handleBaseTicketSelection}
            onTicketChange={handleTicketChange}
            onPrimaryChange={handlePrimaryChange}
            onDateChange={handleDateChange}
            onFamilyMemberChange={handleFamilyMemberChange}
            onRemoveFamilyMember={removeFamilyMember}
            onKidsFormChange={handleKidsFormChange}
            onRemoveKidsForm={removeKidsForm}
            onSubmit={handleSubmit}
            getTotalPrice={getTotalPrice}
            getTotalPriceWithDiscount={getTotalPriceWithDiscount}
            getRequiredFamilyMemberCount={getRequiredFamilyMemberCount}
            onEnsureFamilyMembers={ensureFamilyMembersForFamilyPass}
            onAll11DayPassCounterChange={handleAll11DayPassCounterChange}
            all11DayPassCounters={all11DayPassCounters}
            onAll11DayPassCheckboxChange={handleAll11DayPassCheckboxChange}
            all11DayPassCheckboxes={all11DayPassCheckboxes}
            isWithinGarbaDateRange={isWithinGarbaDateRange}
            hasKidsGarbaDates={hasKidsGarbaDates}
            hasYouthGarbaDates={hasYouthGarbaDates}
            hasKidsInAgeRange={hasKidsInAgeRange}
            hasYouthInAgeRange={hasYouthInAgeRange}
            promocodeData={promocodeData}
            isPromocodeApplied={isPromocodeApplied}
            onPromocodeApply={setIsPromocodeApplied}
          />
        )}
      </div>
    </section>
  );
};

export default RegistrationForm;
