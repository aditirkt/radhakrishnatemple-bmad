import React, { useState, useEffect } from 'react';

import { TicketType, DateSelection as DateSelectionType } from '../types';
import {
  getDateSelectionRules,
  getAvailableDatesForPicker,
  getDateRangeDescription,
  TEN_DAY_START_DATE,
  TEN_DAY_END_DATE,
} from '../utils/date-logic';

import { DatePicker } from '../../../components/datepicker/datepicker';

interface DateSelectionSectionProps {
  ticketType: TicketType | null;
  startDate: string;
  endDate: string;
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
      <p className="text-white/80 text-sm text-center">Select your preferred date range</p>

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

      {/* Duration display */}
      {startDate && endDate && (
        <div className="mt-4 p-3 bg-white/10 rounded-lg">
          <div className="flex items-center justify-center gap-2 text-sm">
            <span className="text-white/80">Total Duration:</span>
            <span className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white font-semibold rounded border border-blue-400/30">
              {(() => {
                const start = new Date(startDate);
                const end = new Date(endDate);
                const diffTime = Math.abs(end.getTime() - start.getTime());
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
                return `${diffDays} ${diffDays === 1 ? 'Day' : 'Days'}`;
              })()}
            </span>
          </div>
        </div>
      )}
    </div>
  );

  const renderFixedDates = () => (
    <div className="space-y-4">
      <p className="text-white/80 text-sm text-center">Your 11-day pass covers the following dates</p>

      <div className="bg-purple-500/15 border border-purple-400/25 rounded-lg p-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-white font-medium">
              {(() => {
                const [year, month, day] = TEN_DAY_START_DATE.split('-').map(Number);
                return new Date(year, month - 1, day).toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                });
              })()}
            </p>
            <p className="text-white/70 text-xs">Start</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
            <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
            <div className="w-1 h-1 bg-purple-400 rounded-full"></div>
          </div>

          <div className="text-center sm:text-right">
            <p className="text-white font-medium">
              {(() => {
                const [year, month, day] = TEN_DAY_END_DATE.split('-').map(Number);
                return new Date(year, month - 1, day).toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                });
              })()}
            </p>
            <p className="text-white/70 text-xs">End</p>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-white/10">
          <div className="flex items-center justify-center gap-2 text-sm">
            <span className="text-white/80">Duration:</span>
            <span className="text-white font-semibold">11 Days</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-5 border border-blue-400/20">
      <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
        Date Selection
      </h3>

      {/* Date range description */}
      <div className="mb-4 p-3 bg-blue-500/15 rounded-lg border border-blue-400/25">
        <p className="text-blue-200 text-sm">{getDateRangeDescription(ticketType)}</p>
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
