'use client';

import React, { useState, useEffect } from 'react';

interface EventTicket {
  id: number;
  minage: number;
  maxage: number;
  name: string;
  price?: number;
}

interface FormData {
  participantOrGroupName: string;
  soloParticipantName: string;
  soloParticipantAgeGroup: string;
  workshopTimeSlot?: string;
  eventNames?: {
    [eventId: string]: string;
  };
}

interface EventFormData extends FormData {
  totalNumberOfParticipants?: string;
  ageGroup?: string;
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
  eventType?: 'normal' | 'group' | 'solo';
  totalPrice?: number;
  workshopTimeSlot?: string;
}

interface EventFormProps {
  selectedEvents: string[];
  onFormDataChange?: (formData: EventFormData) => void;
  errors?: { [key: string]: string };
  eventTickets?: EventTicket[];
}

interface Participant {
  name: string;
  ageGroup: string;
}

interface AgeGroup {
  value: string;
  label: string;
}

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

// Workshop detection
const isWorkshopEvent = (eventName: string): boolean => {
  const name = eventName.toLowerCase();
  return name.includes('workshop');
};

// Dahi Handi detection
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

const EventForm: React.FC<EventFormProps> = ({ selectedEvents, onFormDataChange, errors = {}, eventTickets = [] }) => {
  const [formData, setFormData] = useState<FormData>({
    participantOrGroupName: '',
    soloParticipantName: '',
    soloParticipantAgeGroup: '',
    workshopTimeSlot: '',
    eventNames: {},
  });
  const [eventParticipants, setEventParticipants] = useState<{
    [eventId: string]: {
      totalNumberOfParticipants: string;
      participants: Array<{
        name: string;
        ageGroup: string;
      }>;
    };
  }>({});

  // Age groups for different events
  const defaultAgeGroups: AgeGroup[] = [
    { value: 'group-a', label: 'Group A - 3 and under' },
    { value: 'group-b', label: 'Group B - 4-5 years' },
    { value: 'group-c', label: 'Group C - 6-8 years' },
    { value: 'group-d', label: 'Group D - 9 and above' },
  ];

  // Determine which age groups to show based on selected events
  const getAgeGroups = (): AgeGroup[] => {
    // Get the min and max age from selected events
    let minAge = 0;
    let maxAge = 100;

    eventsNeedingForms.forEach((eventId) => {
      const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
      if (eventTicket) {
        minAge = Math.max(minAge, eventTicket.minage);
        maxAge = Math.min(maxAge, eventTicket.maxage);
      }
    });

    console.log('Age range from events:', { minAge, maxAge, eventsNeedingForms });

    // Filter age groups based on min/max age from API
    const filterAgeGroups = (ageGroups: AgeGroup[]): AgeGroup[] => {
      const filtered = ageGroups.filter((group) => {
        // Parse age range from group value
        if (group.value === 'adult') {
          return 18 >= minAge && 18 <= maxAge;
        }

        if (group.value.includes('group-')) {
          // Handle fancy dress groups
          const groupMap: { [key: string]: { min: number; max: number } } = {
            'group-a': { min: 0, max: 3 },
            'group-b': { min: 4, max: 5 },
            'group-c': { min: 6, max: 8 },
            'group-d': { min: 9, max: 17 },
          };
          const groupRange = groupMap[group.value];
          if (groupRange) {
            // Check for overlap between age ranges instead of complete containment
            return groupRange.min <= maxAge && groupRange.max >= minAge;
          }
          return false;
        }

        if (group.value.includes('-')) {
          const [min, max] = group.value.split('-').map(Number);
          // Check for overlap between age ranges instead of complete containment
          return min <= maxAge && max >= minAge;
        }

        return false;
      });

      console.log('Filtered age groups:', { original: ageGroups, filtered, minAge, maxAge });
      return filtered;
    };

    // Always use defaultAgeGroups for all events
    return filterAgeGroups(defaultAgeGroups);
  };

  // Check if we should show dropdown or input field based on age range
  const shouldShowDropdown = (): boolean => {
    if (eventsNeedingForms.length === 0) return false;

    let minAge = 0;
    let maxAge = 100;

    eventsNeedingForms.forEach((eventId) => {
      const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
      if (eventTicket) {
        minAge = Math.max(minAge, eventTicket.minage);
        maxAge = Math.min(maxAge, eventTicket.maxage);
      }
    });

    const shouldShow = minAge === 1 && (maxAge === 17 || maxAge === 18);
    console.log('Should show dropdown:', { minAge, maxAge, shouldShow, eventsNeedingForms });

    // Show dropdown if age range is 3-17 or 3-18
    return shouldShow;
  };

  // Calculate total price based on all selected events
  const calculateTotalPrice = (): number => {
    let total = 0;

    selectedEvents.forEach((eventId) => {
      const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
      if (!eventTicket) return;

      // If no price or price is 0, add 0 to total (free events)
      if (!eventTicket.price || eventTicket.price <= 1) {
        total += 0;
        return;
      }

      const eventType = getEventType(eventTicket.name);

      switch (eventType) {
        case 'solo':
          // Solo events: price per entry
          total += eventTicket.price;
          break;
        case 'group':
          // Group events: flat fee regardless of participant count
          total += eventTicket.price;
          break;
        case 'normal':
        default: {
          // Normal events: price per participant
          const participantCount = parseInt(eventParticipants[eventId]?.totalNumberOfParticipants || '1') || 1;
          total += eventTicket.price * participantCount;
          break;
        }
      }
    });

    return total;
  };

  // Check if event is free (price <= 1)
  const isEventFree = (eventTicket: EventTicket): boolean => {
    return !eventTicket.price || eventTicket.price <= 1;
  };

  // Check if event should show form (only events that need participant information)
  const shouldShowEventForm = (eventTicket: EventTicket): boolean => {
    const eventName = eventTicket.name.toLowerCase();

    // Events that need participant forms:
    // - All paid events
    // - Workshop events
    // - Fancy dress competition
    // - Open stage performances
    // - Solo performances
    // - Group performances
    // - Dahi Handi events
    // - Kids Games events
    if (eventTicket.price && eventTicket.price > 1) return true;

    if (
      eventName.includes('workshop') ||
      eventName.includes('fancy dress') ||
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

    return false;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const updatedFormData = { ...formData, [name]: value };
    setFormData(updatedFormData);

    // Notify parent component of form data changes
    if (onFormDataChange) {
      const totalPrice = calculateTotalPrice();

      // For single events, provide legacy format for backward compatibility
      const eventData =
        selectedEvents.length === 1
          ? {
              ...updatedFormData,
              totalNumberOfParticipants: eventParticipants[selectedEvents[0]]?.totalNumberOfParticipants || '',
              participants: eventParticipants[selectedEvents[0]]?.participants || [],
              eventParticipants,
              totalPrice,
              workshopTimeSlot: updatedFormData.workshopTimeSlot,
            }
          : {
              ...updatedFormData,
              eventParticipants,
              totalPrice,
              workshopTimeSlot: updatedFormData.workshopTimeSlot,
            };

      onFormDataChange(eventData);
    }
  };

  // Handle event-specific name changes
  const handleEventNameChange = (eventId: string, value: string) => {
    const updatedFormData = {
      ...formData,
      eventNames: {
        ...formData.eventNames,
        [eventId]: value,
      },
    };
    setFormData(updatedFormData);

    // Notify parent component of form data changes
    if (onFormDataChange) {
      const totalPrice = calculateTotalPrice();

      // For single events, provide legacy format for backward compatibility
      const eventData =
        selectedEvents.length === 1
          ? {
              ...updatedFormData,
              totalNumberOfParticipants: eventParticipants[selectedEvents[0]]?.totalNumberOfParticipants || '',
              participants: eventParticipants[selectedEvents[0]]?.participants || [],
              eventParticipants,
              totalPrice,
              workshopTimeSlot: updatedFormData.workshopTimeSlot,
            }
          : {
              ...updatedFormData,
              eventParticipants,
              totalPrice,
              workshopTimeSlot: updatedFormData.workshopTimeSlot,
            };

      onFormDataChange(eventData);
    }
  };

  // Handle individual event participant changes
  const handleEventParticipantChange = (eventId: string, totalNumberOfParticipants: string) => {
    const num = parseInt(totalNumberOfParticipants) || 0;
    const currentEventData = eventParticipants[eventId] || { totalNumberOfParticipants: '', participants: [] };

    const newParticipants = Array.from({ length: num }, (_, index) => ({
      name: currentEventData.participants[index]?.name || '',
      ageGroup: currentEventData.participants[index]?.ageGroup || '',
    }));

    const updatedEventParticipants = {
      ...eventParticipants,
      [eventId]: {
        totalNumberOfParticipants,
        participants: newParticipants,
      },
    };

    setEventParticipants(updatedEventParticipants);

    // Notify parent component
    if (onFormDataChange) {
      const totalPrice = calculateTotalPrice();

      // For single events, provide legacy format for backward compatibility
      const eventData =
        selectedEvents.length === 1
          ? {
              ...formData,
              totalNumberOfParticipants: updatedEventParticipants[selectedEvents[0]]?.totalNumberOfParticipants || '',
              participants: updatedEventParticipants[selectedEvents[0]]?.participants || [],
              eventParticipants: updatedEventParticipants,
              totalPrice,
              workshopTimeSlot: formData.workshopTimeSlot,
            }
          : {
              ...formData,
              eventParticipants: updatedEventParticipants,
              totalPrice,
              workshopTimeSlot: formData.workshopTimeSlot,
            };

      onFormDataChange(eventData);
    }
  };

  const handleEventParticipantDetailChange = (
    eventId: string,
    index: number,
    field: keyof Participant,
    value: string,
  ) => {
    const currentEventData = eventParticipants[eventId] || { totalNumberOfParticipants: '', participants: [] };
    const newParticipants = [...currentEventData.participants];
    newParticipants[index] = { ...newParticipants[index], [field]: value };

    const updatedEventParticipants = {
      ...eventParticipants,
      [eventId]: {
        ...currentEventData,
        participants: newParticipants,
      },
    };

    setEventParticipants(updatedEventParticipants);

    // Notify parent component
    if (onFormDataChange) {
      const totalPrice = calculateTotalPrice();

      // For single events, provide legacy format for backward compatibility
      const eventData =
        selectedEvents.length === 1
          ? {
              ...formData,
              totalNumberOfParticipants: updatedEventParticipants[selectedEvents[0]]?.totalNumberOfParticipants || '',
              participants: updatedEventParticipants[selectedEvents[0]]?.participants || [],
              eventParticipants: updatedEventParticipants,
              totalPrice,
              workshopTimeSlot: formData.workshopTimeSlot,
            }
          : {
              ...formData,
              eventParticipants: updatedEventParticipants,
              totalPrice,
              workshopTimeSlot: formData.workshopTimeSlot,
            };

      onFormDataChange(eventData);
    }
  };

  // Reset form when selected events change
  useEffect(() => {
    // Only reset data for events that are no longer selected
    const currentEventIds = Object.keys(eventParticipants);
    const newEventIds = selectedEvents;

    // Remove data for events that are no longer selected
    const updatedEventParticipants = { ...eventParticipants };
    currentEventIds.forEach((eventId) => {
      if (!newEventIds.includes(eventId)) {
        delete updatedEventParticipants[eventId];
      }
    });

    // Only reset form data if all events were removed
    if (selectedEvents.length === 0) {
      setFormData({
        participantOrGroupName: '',
        soloParticipantName: '',
        soloParticipantAgeGroup: '',
        workshopTimeSlot: '',
        eventNames: {},
      });
      setEventParticipants({});
    } else {
      // Preserve existing event data but remove names for deselected events
      const updatedEventNames = { ...formData.eventNames };
      currentEventIds.forEach((eventId) => {
        if (!newEventIds.includes(eventId)) {
          delete updatedEventNames[eventId];
        }
      });

      setFormData({
        ...formData,
        eventNames: updatedEventNames,
      });
      setEventParticipants(updatedEventParticipants);
    }
  }, [selectedEvents]);

  // Don't render if no participation events are selected
  if (selectedEvents.length === 0) {
    return null;
  }

  // Filter events that need forms
  const eventsNeedingForms = selectedEvents.filter((eventId) => {
    const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
    return eventTicket && shouldShowEventForm(eventTicket);
  });

  // Don't render if no events need forms
  if (eventsNeedingForms.length === 0) {
    return null;
  }

  const availableAgeGroups = getAgeGroups();
  const showDropdown = shouldShowDropdown();
  const totalPrice = calculateTotalPrice();

  console.log('Render state:', {
    availableAgeGroups,
    showDropdown,
    selectedEvents,
    eventsNeedingForms,
    eventTickets: eventTickets.length,
    totalPrice,
  });

  // Render event type indicator
  const renderEventTypeIndicator = () => {
    return (
      <div className="mb-4 p-3 bg-gradient-to-r from-primary/10 to-primaryDark/10 rounded-lg border border-primary/20">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-primaryDark mb-0.5">Selected Events</h3>
            <p className="text-xs text-primaryDark/70">
              {eventsNeedingForms.length} event{eventsNeedingForms.length > 1 ? 's' : ''} requiring registration
            </p>
          </div>
          {totalPrice > 0 && (
            <div className="text-right">
              <p className="text-xs text-primaryDark/70">Total</p>
              <p className="text-sm font-bold text-primaryDark">${totalPrice.toFixed(2)}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Render individual event form
  const renderEventForm = (eventId: string) => {
    const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
    if (!eventTicket) return null;

    const eventType = getEventType(eventTicket.name);
    const eventData = eventParticipants[eventId] || { totalNumberOfParticipants: '', participants: [] };
    const participantCount = parseInt(eventData.totalNumberOfParticipants) || 0;
    const showParticipantDetails = participantCount > 1;

    const typeLabels = {
      normal: isDahiHandiEvent(eventTicket.name)
        ? 'Dahi Handi Event'
        : isKidsGamesEvent(eventTicket.name)
          ? 'Kids Games Event'
          : 'Individual Event',
      group: 'Group Performance',
      solo: 'Solo Performance',
    };

    const typeColors = {
      normal: isDahiHandiEvent(eventTicket.name)
        ? 'from-orange-500/10 to-orange-600/10 border-orange-500/20'
        : isKidsGamesEvent(eventTicket.name)
          ? 'from-pink-500/10 to-pink-600/10 border-pink-500/20'
          : 'from-blue-500/10 to-blue-600/10 border-blue-500/20',
      group: 'from-green-500/10 to-green-600/10 border-green-500/20',
      solo: 'from-purple-500/10 to-purple-600/10 border-purple-500/20',
    };

    return (
      <div key={eventId} className={`mb-4 p-4 bg-gradient-to-r ${typeColors[eventType]} rounded-lg border`}>
        {/* Event Header */}
        <div className="mb-3 pb-2 border-b border-primary/10">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-primaryDark mb-1">{eventTicket.name}</h3>
              <p className="text-xs text-primaryDark/60">{typeLabels[eventType]}</p>
            </div>
            {eventTicket.price && (
              <div className="text-right ml-2">
                <p className="text-xs text-primaryDark/60">Price</p>
                <p className="text-sm font-bold text-primaryDark">
                  {isEventFree(eventTicket) ? 'Free' : `$${eventTicket.price.toFixed(2)}`}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Solo Event Fields */}
        {eventType === 'solo' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-primaryDark mb-1">Performer Name *</label>
              <input
                type="text"
                value={formData.soloParticipantName}
                onChange={handleChange}
                name="soloParticipantName"
                className={`w-full px-3 py-2 bg-white/80 border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 text-sm text-primaryDark placeholder-primaryDark/40 transition-all duration-200 ${
                  errors.Event_soloParticipantName || (!formData.soloParticipantName.trim() && eventType === 'solo')
                    ? 'border-red-400'
                    : 'border-primary/30'
                }`}
                placeholder="Enter performer name"
                required
              />
              {errors.Event_soloParticipantName && (
                <p className="text-red-400 text-xs mt-1">{errors.Event_soloParticipantName}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-primaryDark mb-1">Age Group *</label>
              {showDropdown ? (
                <select
                  value={formData.soloParticipantAgeGroup}
                  onChange={handleChange}
                  name="soloParticipantAgeGroup"
                  className={`w-full px-3 py-2 bg-white/80 border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 text-sm text-primaryDark transition-all duration-200 ${
                    errors.Event_soloParticipantAgeGroup || (!formData.soloParticipantAgeGroup && eventType === 'solo')
                      ? 'border-red-400'
                      : 'border-primary/30'
                  }`}
                  required
                >
                  <option value="">Select age group</option>
                  {availableAgeGroups.map((group) => (
                    <option key={group.value} value={group.value}>
                      {group.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={formData.soloParticipantAgeGroup}
                  onChange={handleChange}
                  name="soloParticipantAgeGroup"
                  className={`w-full px-3 py-2 bg-white/80 border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 text-sm text-primaryDark placeholder-primaryDark/40 transition-all duration-200 ${
                    errors.Event_soloParticipantAgeGroup || (!formData.soloParticipantAgeGroup && eventType === 'solo')
                      ? 'border-red-400'
                      : 'border-primary/30'
                  }`}
                  placeholder="e.g., 3-5 years"
                  required
                />
              )}
              {errors.Event_soloParticipantAgeGroup && (
                <p className="text-red-400 text-xs mt-1">{errors.Event_soloParticipantAgeGroup}</p>
              )}
            </div>
          </div>
        )}

        {/* Group Event Fields */}
        {eventType === 'group' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-primaryDark mb-1">Group Name (Optional)</label>
              <input
                type="text"
                value={formData.participantOrGroupName}
                onChange={handleChange}
                name="participantOrGroupName"
                className="w-full px-3 py-2 bg-white/80 border border-primary/30 rounded-md focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 text-sm text-primaryDark placeholder-primaryDark/40 transition-all duration-200"
                placeholder="Enter group name"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-primaryDark mb-1">Number of Members *</label>
              <select
                value={eventData.totalNumberOfParticipants}
                onChange={(e) => handleEventParticipantChange(eventId, e.target.value)}
                className={`w-full px-3 py-2 bg-white/80 border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 text-sm text-primaryDark transition-all duration-200 ${
                  errors[`Event_${eventId}_totalNumberOfParticipants`] ||
                  (!eventData.totalNumberOfParticipants && eventType === 'group')
                    ? 'border-red-400'
                    : 'border-primary/30'
                }`}
                required
              >
                <option value="">Select members</option>
                {Array.from({ length: 20 }, (_, i) => i + 2).map((num) => (
                  <option key={num} value={num.toString()}>
                    {num} {num === 1 ? 'member' : 'members'}
                  </option>
                ))}
              </select>
              {errors[`Event_${eventId}_totalNumberOfParticipants`] && (
                <p className="text-red-400 text-xs mt-1">{errors[`Event_${eventId}_totalNumberOfParticipants`]}</p>
              )}
            </div>

            {/* Group Member Details */}
            {showParticipantDetails && (
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-primaryDark pt-2 border-t border-primary/10">
                  Member Details
                </h4>
                {eventData.participants.map((participant, index) => (
                  <div key={index} className="p-3 bg-white/60 rounded-md border border-primary/20">
                    <h5 className="text-xs font-medium text-primaryDark mb-2">Member {index + 1}</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs text-primaryDark/70 mb-1">Name *</label>
                        <input
                          type="text"
                          value={participant.name}
                          onChange={(e) => handleEventParticipantDetailChange(eventId, index, 'name', e.target.value)}
                          className={`w-full px-2 py-1.5 bg-white/80 border rounded text-xs text-primaryDark placeholder-primaryDark/40 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200 ${
                            errors[`Event_${eventId}_participant_${index}_name`] ||
                            (!participant.name.trim() && parseInt(eventData.totalNumberOfParticipants) > 0)
                              ? 'border-red-400'
                              : 'border-primary/30'
                          }`}
                          placeholder="Member name"
                          required
                        />
                        {errors[`Event_${eventId}_participant_${index}_name`] && (
                          <p className="text-red-400 text-xs mt-1">
                            {errors[`Event_${eventId}_participant_${index}_name`]}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs text-primaryDark/70 mb-1">Age Group *</label>
                        {showDropdown ? (
                          <select
                            value={participant.ageGroup}
                            onChange={(e) =>
                              handleEventParticipantDetailChange(eventId, index, 'ageGroup', e.target.value)
                            }
                            className={`w-full px-2 py-1.5 bg-white/80 border rounded text-xs text-primaryDark focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200 ${
                              errors[`Event_${eventId}_participant_${index}_ageGroup`] ||
                              (!participant.ageGroup && parseInt(eventData.totalNumberOfParticipants) > 0)
                                ? 'border-red-400'
                                : 'border-primary/30'
                            }`}
                            required
                          >
                            <option value="">Select age</option>
                            {availableAgeGroups.map((group) => (
                              <option key={group.value} value={group.value}>
                                {group.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type="text"
                            value={participant.ageGroup}
                            onChange={(e) =>
                              handleEventParticipantDetailChange(eventId, index, 'ageGroup', e.target.value)
                            }
                            className={`w-full px-2 py-1.5 bg-white/80 border rounded text-xs text-primaryDark placeholder-primaryDark/40 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200 ${
                              errors[`Event_${eventId}_participant_${index}_ageGroup`] ||
                              (!participant.ageGroup && parseInt(eventData.totalNumberOfParticipants) > 0)
                                ? 'border-red-400'
                                : 'border-primary/30'
                            }`}
                            placeholder="e.g., 3-5 years"
                            required
                          />
                        )}
                        {errors[`Event_${eventId}_participant_${index}_ageGroup`] && (
                          <p className="text-red-400 text-xs mt-1">
                            {errors[`Event_${eventId}_participant_${index}_ageGroup`]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Normal Event Fields */}
        {eventType === 'normal' && (
          <div className="space-y-3">
            {/* Workshop Time Slot Selection */}
            {isWorkshopEvent(eventTicket.name) && (
              <div>
                <label className="block text-xs font-medium text-primaryDark mb-1">Time Slot *</label>
                <select
                  value={formData.workshopTimeSlot}
                  onChange={handleChange}
                  name="workshopTimeSlot"
                  className={`w-full px-3 py-2 bg-white/80 border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 text-sm text-primaryDark transition-all duration-200 ${
                    errors.Event_workshopTimeSlot || (!formData.workshopTimeSlot && isWorkshopEvent(eventTicket.name))
                      ? 'border-red-400'
                      : 'border-primary/30'
                  }`}
                  required
                >
                  <option value="">Select time slot</option>
                  <option value="5PM-6PM">5:00 PM - 6:00 PM</option>
                  <option value="6PM-7PM">6:00 PM - 7:00 PM</option>
                </select>
                {errors.Event_workshopTimeSlot && (
                  <p className="text-red-400 text-xs mt-1">{errors.Event_workshopTimeSlot}</p>
                )}
              </div>
            )}

            {/* Dahi Handi Event Fields */}
            {isDahiHandiEvent(eventTicket.name) && (
              <div>
                <label className="block text-xs font-medium text-primaryDark mb-1">Team Name (Optional)</label>
                <input
                  type="text"
                  value={formData.eventNames?.[eventId] || ''}
                  onChange={(e) => handleEventNameChange(eventId, e.target.value)}
                  className="w-full px-3 py-2 bg-white/80 border border-primary/30 rounded-md focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 text-sm text-primaryDark placeholder-primaryDark/40 transition-all duration-200"
                  placeholder="Enter team name"
                />
              </div>
            )}

            {/* Kids Games Event Fields */}
            {isKidsGamesEvent(eventTicket.name) && (
              <div>
                <label className="block text-xs font-medium text-primaryDark mb-1">
                  Parent/Guardian Name (Optional)
                </label>
                <input
                  type="text"
                  value={formData.eventNames?.[eventId] || ''}
                  onChange={(e) => handleEventNameChange(eventId, e.target.value)}
                  className="w-full px-3 py-2 bg-white/80 border border-primary/30 rounded-md focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 text-sm text-primaryDark placeholder-primaryDark/40 transition-all duration-200"
                  placeholder="Enter parent/guardian name"
                />
              </div>
            )}

            {/* Show participant fields for Dahi Handi and Kids Games events */}
            {(isDahiHandiEvent(eventTicket.name) || isKidsGamesEvent(eventTicket.name)) && (
              <div>
                <label className="block text-xs font-medium text-primaryDark mb-1">
                  Number of Participants (Optional)
                </label>
                <select
                  value={eventData.totalNumberOfParticipants}
                  onChange={(e) => handleEventParticipantChange(eventId, e.target.value)}
                  className="w-full px-3 py-2 bg-white/80 border border-primary/30 rounded-md focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 text-sm text-primaryDark transition-all duration-200"
                >
                  <option value="">Select participants (optional)</option>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                    <option key={num} value={num.toString()}>
                      {num} {num === 1 ? 'participant' : 'participants'}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Show required participant fields for other normal events */}
            {!isDahiHandiEvent(eventTicket.name) && !isKidsGamesEvent(eventTicket.name) && (
              <div>
                <label className="block text-xs font-medium text-primaryDark mb-1">Number of Participants *</label>
                <select
                  value={eventData.totalNumberOfParticipants}
                  onChange={(e) => handleEventParticipantChange(eventId, e.target.value)}
                  className={`w-full px-3 py-2 bg-white/80 border rounded-md focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 text-sm text-primaryDark transition-all duration-200 ${
                    errors[`Event_${eventId}_totalNumberOfParticipants`] ||
                    (!eventData.totalNumberOfParticipants && eventType === 'normal')
                      ? 'border-red-400'
                      : 'border-primary/30'
                  }`}
                  required
                >
                  <option value="">Select participants</option>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                    <option key={num} value={num.toString()}>
                      {num} {num === 1 ? 'participant' : 'participants'}
                    </option>
                  ))}
                </select>
                {errors[`Event_${eventId}_totalNumberOfParticipants`] && (
                  <p className="text-red-400 text-xs mt-1">{errors[`Event_${eventId}_totalNumberOfParticipants`]}</p>
                )}
              </div>
            )}

            {/* Individual Participant Details - Show for all participants except Kids Games */}
            {participantCount > 0 && !isKidsGamesEvent(eventTicket.name) && (
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-primaryDark pt-2 border-t border-primary/10">
                  Participant Details
                </h4>
                {eventData.participants.map((participant, index) => (
                  <div key={index} className="p-3 bg-white/60 rounded-md border border-primary/20">
                    <h5 className="text-xs font-medium text-primaryDark mb-2">Participant {index + 1}</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs text-primaryDark/70 mb-1">Name *</label>
                        <input
                          type="text"
                          value={participant.name}
                          onChange={(e) => handleEventParticipantDetailChange(eventId, index, 'name', e.target.value)}
                          className={`w-full px-2 py-1.5 bg-white/80 border rounded text-xs text-primaryDark placeholder-primaryDark/40 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200 ${
                            errors[`Event_${eventId}_participant_${index}_name`] ||
                            (!participant.name.trim() && participantCount > 0)
                              ? 'border-red-400'
                              : 'border-primary/30'
                          }`}
                          placeholder="Participant name"
                          required
                        />
                        {errors[`Event_${eventId}_participant_${index}_name`] && (
                          <p className="text-red-400 text-xs mt-1">
                            {errors[`Event_${eventId}_participant_${index}_name`]}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-xs text-primaryDark/70 mb-1">Age Group *</label>
                        {showDropdown ? (
                          <select
                            value={participant.ageGroup}
                            onChange={(e) =>
                              handleEventParticipantDetailChange(eventId, index, 'ageGroup', e.target.value)
                            }
                            className={`w-full px-2 py-1.5 bg-white/80 border rounded text-xs text-primaryDark focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200 ${
                              errors[`Event_${eventId}_participant_${index}_ageGroup`] ||
                              (!participant.ageGroup && participantCount > 0)
                                ? 'border-red-400'
                                : 'border-primary/30'
                            }`}
                            required
                          >
                            <option value="">Select age</option>
                            {availableAgeGroups.map((group) => (
                              <option key={group.value} value={group.value}>
                                {group.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type="text"
                            value={participant.ageGroup}
                            onChange={(e) =>
                              handleEventParticipantDetailChange(eventId, index, 'ageGroup', e.target.value)
                            }
                            className={`w-full px-2 py-1.5 bg-white/80 border rounded text-xs text-primaryDark placeholder-primaryDark/40 focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-all duration-200 ${
                              errors[`Event_${eventId}_participant_${index}_ageGroup`] ||
                              (!participant.ageGroup && participantCount > 0)
                                ? 'border-red-400'
                                : 'border-primary/30'
                            }`}
                            placeholder="e.g., 3-5 years"
                            required
                          />
                        )}
                        {errors[`Event_${eventId}_participant_${index}_ageGroup`] && (
                          <p className="text-red-400 text-xs mt-1">
                            {errors[`Event_${eventId}_participant_${index}_ageGroup`]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full">
      {renderEventTypeIndicator()}

      <div className="space-y-3">
        {/* Render individual forms for each selected event */}
        {eventsNeedingForms.map((eventId) => renderEventForm(eventId))}
      </div>
    </div>
  );
};

export default EventForm;
