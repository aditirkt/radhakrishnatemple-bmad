import React, { useState, useEffect } from 'react';

import { TicketType, DateSelection as DateSelectionType } from '../types';
import {
  getDateSelectionRules,
  getAvailableDatesForPicker,
  getDateRangeDescription,
  PASS_TICKET_START_DATE,
  PASS_TICKET_END_DATE,
  TEN_DAY_START_DATE,
  TEN_DAY_END_DATE,
} from '../utils/date-logic';

import { DatePicker } from '../../../components/datepicker/datepicker';

interface DateSelectionSectionProps {
  ticketType: TicketType | null;
  startDate: string;
  endDate: string;
  selectedDates: string[];
  onDateChange: (field: string, value: string | string[]) => void;
  errors?: {
    startDate?: string;
    endDate?: string;
    selectedDates?: string;
  };
  // Add support for multiple ticket types
  hasMainEventTicket?: boolean;
}

const DateSelectionSection: React.FC<DateSelectionSectionProps> = ({
  ticketType,
  startDate,
  endDate,
  selectedDates,
  onDateChange,
  errors,
  hasMainEventTicket = false,
}) => {
  const [dateRules, setDateRules] = useState<DateSelectionType | null>(null);
  const [availableDates, setAvailableDates] = useState<{
    min?: string;
    max?: string;
    availableDates: string[];
  }>({
    availableDates: [],
  });

  useEffect(() => {
    if (ticketType) {
      const rules = getDateSelectionRules(ticketType);
      const dates = getAvailableDatesForPicker(ticketType);
      setDateRules(rules);
      setAvailableDates(dates);
    }
  }, [ticketType]);

  if (!ticketType || !dateRules) {
    return null;
  }

  const handleDateChange = (field: string, value: string) => {
    if (field === 'startDate') {
      onDateChange('startDate', value);
      // Clear end date if it's before the new start date
      if (endDate && value >= endDate) {
        onDateChange('endDate', '');
      }
    } else if (field === 'endDate') {
      onDateChange('endDate', value);
    }
  };

  const renderDateRangePicker = () => (
    <div id="main-event-dates" className="space-y-4">
      <p className="text-white/80 text-sm">Select your preferred date range:</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-white mb-2">
            Start Date <span className="text-red-400">*</span>
          </label>
          <DatePicker
            value={startDate}
            onChange={(value) => handleDateChange('startDate', value)}
            error={errors?.startDate}
            min={availableDates.min}
            max={availableDates.max}
            required={true}
            colorScheme="dark"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2">
            End Date <span className="text-red-400">*</span>
          </label>
          <DatePicker
            value={endDate}
            onChange={(value) => handleDateChange('endDate', value)}
            error={errors?.endDate}
            min={startDate || availableDates.min}
            max={availableDates.max}
            required={true}
            colorScheme="dark"
          />
        </div>
      </div>
    </div>
  );

  const renderFixedDates = () => (
    <div className="space-y-3">
      <p className="text-white/80 text-sm">Your 11-day pass covers the following dates:</p>
      <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white font-medium">
              {(() => {
                const [year, month, day] = TEN_DAY_START_DATE.split('-').map(Number);
                return new Date(year, month - 1, day).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                });
              })()}
            </p>
            <p className="text-white/70 text-sm">Start Date</p>
          </div>
          <div className="text-center">
            <svg className="w-6 h-6 text-primary mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
          <div className="text-right">
            <p className="text-white font-medium">
              {(() => {
                const [year, month, day] = TEN_DAY_END_DATE.split('-').map(Number);
                return new Date(year, month - 1, day).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                });
              })()}
            </p>
            <p className="text-white/70 text-sm">End Date</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white/5 rounded-lg p-4 border border-white/20">
      <h3 className="text-lg font-semibold text-white mb-3">Date Selection</h3>

      {/* Date range description */}
      <div className="mb-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded">
        <p className="text-blue-300 text-sm">{getDateRangeDescription(ticketType)}</p>
      </div>

      {/* Main Event Date Selection */}
      {hasMainEventTicket && (
        <>
          {/* Show date range picker for Adult/Kids/Family Pass tickets */}
          {(ticketType === 'adult-pass' || ticketType === 'kids-pass' || ticketType === 'family-pass') &&
            renderDateRangePicker()}

          {/* Show fixed dates for 10-Day Pass tickets */}
          {(ticketType === 'all-10-day-adult' || ticketType === 'all-10-day-kids') && renderFixedDates()}
        </>
      )}
    </div>
  );
};

export default DateSelectionSection;
