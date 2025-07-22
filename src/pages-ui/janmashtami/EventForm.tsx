'use client';

import React, { useState, useEffect } from 'react';

interface EventTicket {
  id: number;
  minage: number;
  maxage: number;
}

interface FormData {
  participantOrGroupName: string;
  ageGroup: string;
  totalNumberOfParticipants: string;
}

interface EventFormData extends FormData {
  participants: Participant[];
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

const EventForm: React.FC<EventFormProps> = ({ selectedEvents, onFormDataChange, errors = {}, eventTickets = [] }) => {
  const [formData, setFormData] = useState<FormData>({
    participantOrGroupName: '',
    ageGroup: '',
    totalNumberOfParticipants: '',
  });
  const [participants, setParticipants] = useState<Participant[]>([]);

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

    selectedEvents.forEach((eventId) => {
      const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
      if (eventTicket) {
        minAge = Math.max(minAge, eventTicket.minage);
        maxAge = Math.min(maxAge, eventTicket.maxage);
      }
    });

    console.log('Age range from events:', { minAge, maxAge, selectedEvents });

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
    if (selectedEvents.length === 0) return false;

    let minAge = 0;
    let maxAge = 100;

    selectedEvents.forEach((eventId) => {
      const eventTicket = eventTickets.find((ticket) => ticket.id.toString() === eventId);
      if (eventTicket) {
        minAge = Math.max(minAge, eventTicket.minage);
        maxAge = Math.min(maxAge, eventTicket.maxage);
      }
    });

    const shouldShow = minAge === 1 && (maxAge === 17 || maxAge === 18);
    console.log('Should show dropdown:', { minAge, maxAge, shouldShow, selectedEvents });

    // Show dropdown if age range is 3-17 or 3-18
    return shouldShow;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const finalValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    const updatedFormData = { ...formData, [name]: finalValue };
    setFormData(updatedFormData);

    // Update participants array when total number of participants changes
    if (name === 'totalNumberOfParticipants') {
      const num = parseInt(value) || 0;
      const newParticipants = Array.from({ length: num }, (_, index) => ({
        name: participants[index]?.name || '',
        ageGroup: participants[index]?.ageGroup || '',
      }));
      setParticipants(newParticipants);

      // Notify parent with updated data including participants
      if (onFormDataChange) {
        onFormDataChange({ ...updatedFormData, participants: newParticipants });
      }
    } else {
      // Notify parent component of form data changes
      if (onFormDataChange) {
        onFormDataChange({ ...updatedFormData, participants });
      }
    }
  };

  const handleParticipantChange = (index: number, field: keyof Participant, value: string) => {
    const newParticipants = [...participants];
    newParticipants[index] = { ...newParticipants[index], [field]: value };
    setParticipants(newParticipants);

    // Notify parent component of participant changes
    if (onFormDataChange) {
      onFormDataChange({ ...formData, participants: newParticipants });
    }
  };

  // Reset form when selected events change
  useEffect(() => {
    setFormData({
      participantOrGroupName: '',
      ageGroup: '',
      totalNumberOfParticipants: '',
    });
    setParticipants([]);
  }, [selectedEvents]);

  // Don't render if no participation events are selected
  if (selectedEvents.length === 0) {
    return null;
  }

  const availableAgeGroups = getAgeGroups();
  const showDropdown = shouldShowDropdown();
  const showParticipantDetails = parseInt(formData.totalNumberOfParticipants) > 1;

  console.log('Render state:', {
    availableAgeGroups,
    showDropdown,
    selectedEvents,
    eventTickets: eventTickets.length,
  });

  return (
    <div className="w-full">
      <div className="space-y-6">
        {/* Event Registration Information */}
        <div className="space-y-4">
          {/* Participant or Group Name */}
          <div className="group">
            <label htmlFor="participantOrGroupName" className="block text-sm font-semibold text-black mb-2 opacity-90">
              Participant Name or Group Name *
            </label>
            <input
              id="participantOrGroupName"
              name="participantOrGroupName"
              type="text"
              value={formData.participantOrGroupName}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-white/10 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primaryDark/50 focus:border-primaryDark/50 text-black placeholder-primaryDark/50 transition-all duration-300 backdrop-blur-sm ${
                errors.Event_participantOrGroupName ? 'border-red-400' : 'border-primaryDark/20'
              }`}
              placeholder="Enter participant name or group name"
              required
            />
            {errors.Event_participantOrGroupName && (
              <p className="text-red-400 text-sm mt-1">{errors.Event_participantOrGroupName}</p>
            )}
          </div>

          {/* Age Group - Show for all participation events */}
          <div className="group">
            <label htmlFor="ageGroup" className="block text-sm font-semibold text-black mb-2 opacity-90">
              Age Group Category *
            </label>
            {showDropdown ? (
              <select
                id="ageGroup"
                name="ageGroup"
                value={formData.ageGroup}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white/10 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primaryDark/50 focus:border-primaryDark/50 text-black transition-all duration-300 backdrop-blur-sm ${
                  errors.Event_ageGroup ? 'border-red-400' : 'border-primaryDark/20'
                }`}
                required
              >
                <option value="" className="bg-gray-800">
                  Select age group
                </option>
                {availableAgeGroups.map((group) => (
                  <option key={group.value} value={group.value} className="bg-gray-800">
                    {group.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id="ageGroup"
                name="ageGroup"
                type="text"
                value={formData.ageGroup}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-white/10 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primaryDark/50 focus:border-primaryDark/50 text-black placeholder-primaryDark/50 transition-all duration-300 backdrop-blur-sm ${
                  errors.Event_ageGroup ? 'border-red-400' : 'border-primaryDark/20'
                }`}
                placeholder="Enter age group (e.g., 3-5 years, 6-8 years)"
                required
              />
            )}
            {errors.Event_ageGroup && <p className="text-red-400 text-sm mt-1">{errors.Event_ageGroup}</p>}
          </div>

          {/* Total Number of Participants */}
          <div className="group">
            <label
              htmlFor="totalNumberOfParticipants"
              className="block text-sm font-semibold text-black mb-2 opacity-90"
            >
              Total Number of Participants *
            </label>
            <select
              id="totalNumberOfParticipants"
              name="totalNumberOfParticipants"
              value={formData.totalNumberOfParticipants}
              onChange={handleChange}
              className={`w-full px-4 py-3 bg-white/10 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 text-black transition-all duration-300 backdrop-blur-sm ${
                errors.Event_totalNumberOfParticipants ? 'border-red-400' : 'border-primaryDark/20'
              }`}
              required
            >
              <option value="" className="bg-gray-800">
                Select number of participants
              </option>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((num) => (
                <option key={num} value={num.toString()} className="bg-gray-800">
                  {num} {num === 1 ? 'participant' : 'participants'}
                </option>
              ))}
            </select>
            {errors.Event_totalNumberOfParticipants && (
              <p className="text-red-400 text-sm mt-1">{errors.Event_totalNumberOfParticipants}</p>
            )}
          </div>

          {/* Individual Participant Details - Only show when more than 1 participant */}
          {showParticipantDetails && (
            <div className="space-y-4">
              <h4 className="text-base font-semibold text-black">Individual Participant Details</h4>
              {participants.map((participant, index) => (
                <div key={index} className="p-4 bg-primaryDark/5 rounded-xl border border-primaryDark/10">
                  <h5 className="text-black font-semibold mb-3">Participant {index + 1}</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="group">
                      <label className="block text-sm font-semibold text-black mb-2 opacity-90">Name *</label>
                      <input
                        type="text"
                        value={participant.name}
                        onChange={(e) => handleParticipantChange(index, 'name', e.target.value)}
                        className={`w-full px-4 py-3 bg-primaryDark/10 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primaryDark/50 focus:border-primaryDark/50 text-black placeholder-primaryDark/50 transition-all duration-300 backdrop-blur-sm ${
                          errors[`Event_participant_${index}_name`] ? 'border-red-400' : 'border-primaryDark/20'
                        }`}
                        placeholder="Participant name"
                        required
                      />
                      {errors[`Event_participant_${index}_name`] && (
                        <p className="text-red-400 text-sm mt-1">{errors[`Event_participant_${index}_name`]}</p>
                      )}
                    </div>
                    <div className="group">
                      <label className="block text-sm font-semibold text-black mb-2 opacity-90">Age Group *</label>
                      {showDropdown ? (
                        <select
                          value={participant.ageGroup}
                          onChange={(e) => handleParticipantChange(index, 'ageGroup', e.target.value)}
                          className={`w-full px-4 py-3 bg-primaryDark/10 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primaryDark/50 focus:border-primaryDark/50 text-black transition-all duration-300 backdrop-blur-sm ${
                            errors[`Event_participant_${index}_ageGroup`] ? 'border-red-400' : 'border-primaryDark/20'
                          }`}
                          required
                        >
                          <option value="" className="bg-gray-800">
                            Select age group
                          </option>
                          {availableAgeGroups.map((group) => (
                            <option key={group.value} value={group.value} className="bg-gray-800">
                              {group.label}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          value={participant.ageGroup}
                          onChange={(e) => handleParticipantChange(index, 'ageGroup', e.target.value)}
                          className={`w-full px-4 py-3 bg-primaryDark/10 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primaryDark/50 focus:border-primaryDark/50 text-black placeholder-primaryDark/50 transition-all duration-300 backdrop-blur-sm ${
                            errors[`Event_participant_${index}_ageGroup`] ? 'border-red-400' : 'border-primaryDark/20'
                          }`}
                          placeholder="Enter age group (e.g., 3-5 years, 6-8 years)"
                          required
                        />
                      )}
                      {errors[`Event_participant_${index}_ageGroup`] && (
                        <p className="text-red-400 text-sm mt-1">{errors[`Event_participant_${index}_ageGroup`]}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventForm;
