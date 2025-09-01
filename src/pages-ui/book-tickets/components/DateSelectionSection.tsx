import React, { useState, useEffect } from 'react';

import { TicketType, DateSelection as DateSelectionType } from '../types';
import {
  getDateSelectionRules,
  getAvailableDatesForPicker,
  getDateRangeDescription,
  GARBA_WORKSHOP_DATES,
  PASS_TICKET_START_DATE,
  PASS_TICKET_END_DATE,
  SEVEN_DAY_START_DATE,
  SEVEN_DAY_END_DATE,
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
  hasGarbaWorkshop?: boolean;
  hasMainEventTicket?: boolean;
}

const DateSelectionSection: React.FC<DateSelectionSectionProps> = ({
  ticketType,
  startDate,
  endDate,
  selectedDates,
  onDateChange,
  errors,
  hasGarbaWorkshop = false,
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

      // Auto-set dates for 7-day passes
      if (ticketType === '7-day-adult' || ticketType === '7-day-kids') {
        onDateChange('startDate', SEVEN_DAY_START_DATE);
        onDateChange('endDate', SEVEN_DAY_END_DATE);
      }
    }
  }, [ticketType, onDateChange]);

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

  const handleGarbaDateToggle = (date: string) => {
    const newSelectedDates = selectedDates.includes(date)
      ? selectedDates.filter((d) => d !== date)
      : [...selectedDates, date];
    onDateChange('selectedDates', newSelectedDates);
  };

  const renderDateRangePicker = () => (
    <div className="space-y-4">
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
      <p className="text-white/80 text-sm">Your 7-day pass covers the following dates:</p>
      <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white font-medium">
              {(() => {
                const [year, month, day] = SEVEN_DAY_START_DATE.split('-').map(Number);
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
                const [year, month, day] = SEVEN_DAY_END_DATE.split('-').map(Number);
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

          {/* Show fixed dates for 7-Day Pass tickets */}
          {(ticketType === '7-day-adult' || ticketType === '7-day-kids') && renderFixedDates()}

          {/* Show date range picker when base ticket is workshop but main event tickets are in addons */}
          {ticketType === 'garba-workshop' && hasMainEventTicket && (
            <div className="mt-6 pt-4 border-t border-white/20">
              <h4 className="text-md font-semibold text-white mb-3">Main Event Dates</h4>
              <div className="space-y-4">
                <p className="text-white/80 text-sm">Select your preferred date range for the main event:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Start Date <span className="text-red-400">*</span>
                    </label>
                    <DatePicker
                      value={startDate}
                      onChange={(value) => onDateChange('startDate', value)}
                      error={errors?.startDate}
                      min={PASS_TICKET_START_DATE}
                      max={PASS_TICKET_END_DATE}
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
                      onChange={(value) => onDateChange('endDate', value)}
                      error={errors?.endDate}
                      min={startDate || PASS_TICKET_START_DATE}
                      max={PASS_TICKET_END_DATE}
                      required={true}
                      colorScheme="dark"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Garba Workshop Date Selection */}
      {hasGarbaWorkshop && (
        <div className="mt-6 pt-4 border-t border-white/20">
          <h4 className="text-md font-semibold text-white mb-3">Garba Workshop Dates</h4>
          <div className="space-y-3">
            <p className="text-white/80 text-sm">Select the workshop dates you&apos;d like to attend:</p>
            <div className="grid grid-cols-1 gap-2">
              {GARBA_WORKSHOP_DATES.map((date) => {
                const isSelected = selectedDates.includes(date);
                // Parse the date string manually to avoid timezone issues
                const [year, month, day] = date.split('-').map(Number);
                const displayDate = new Date(year, month - 1, day).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                });

                return (
                  <label
                    key={date}
                    className={`flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? 'bg-primary/20 border-primary/50'
                        : 'bg-white/5 border-white/20 hover:border-white/30'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleGarbaDateToggle(date)}
                      className="w-4 h-4 text-primary bg-white border-gray-300 rounded focus:ring-primary focus:ring-2"
                    />
                    <span className={`font-medium ${isSelected ? 'text-primary' : 'text-white'}`}>{displayDate}</span>
                  </label>
                );
              })}
            </div>
            <p className="text-white/60 text-xs">You can select one or both workshop dates.</p>
            {errors?.selectedDates && (
              <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                {errors.selectedDates}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DateSelectionSection;
