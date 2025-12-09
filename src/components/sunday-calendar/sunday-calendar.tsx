'use client';

import { useState, useEffect, useMemo } from 'react';

import { cn } from '@/utils/tailwind';
import {
  getNextSundays,
  formatSundayDateShort,
  formatSundayDate,
  isSunday,
  getMinSundayDate,
} from '@/utils/sunday-date-helper';
import { LiveStreamScheduleItem } from '@/types/event';

import { SundayDatePicker } from './sunday-date-picker';

interface Seva {
  id: number;
  Title: string;
  Price: number;
  InrPrice: number | null;
}

interface ScheduleItem {
  id: number;
  Date: string;
  StartTime: string;
  EndTIme?: string;
  TimeZone?: string;
  Details?: string;
  Venue?: {
    city?: string;
    address?: string;
    country?: {
      name?: string;
      shortName?: string;
    };
    latitude?: number;
    longitude?: number;
  };
  Stream?: {
    id: number;
    StreamIFrame?: string;
    ChatIFrame?: string | null;
    Default?: boolean;
  } | null;
  Sevas?: Seva[];
}

interface SundayCalendarProps {
  selectedSunday: string | null;
  onSelectSunday: (sunday: string | null) => void;
  eventSevas: Seva[];
  schedule?: LiveStreamScheduleItem[] | ScheduleItem[];
  selectedCurrency?: 'usd' | 'inr';
  onCurrencyChange?: (currency: 'usd' | 'inr') => void;
  onSevasChange?: (sevas: Set<number>) => void;
  className?: string;
}

/**
 * Premium Sunday Calendar Component with Seva Selection
 * - Calendar only allows Sunday selection (other dates disabled)
 * - When Sunday selected, displays all available sevas (Mahaprasad, Fruits & Flowers, Aarti)
 * - Users can select multiple sevas for the chosen Sunday
 * - Optimized for both desktop and mobile
 */
// Helper function to normalize dates to YYYY-MM-DD format
const normalizeDate = (date: string): string => {
  return date.includes('T') ? date.split('T')[0] : date;
};

export const SundayCalendar = ({
  selectedSunday,
  onSelectSunday,
  eventSevas,
  schedule,
  selectedCurrency = 'usd',
  onCurrencyChange,
  onSevasChange,
  className,
}: SundayCalendarProps) => {
  const [upcomingSundays, setUpcomingSundays] = useState<string[]>([]);
  const [selectedSevas, setSelectedSevas] = useState<Set<number>>(new Set());
  const [tempCalendarDate, setTempCalendarDate] = useState<string>('');
  const [hasInitializedDefault, setHasInitializedDefault] = useState(false);
  const [invalidSelectedDate, setInvalidSelectedDate] = useState<string | null>(null);

  // Initialize upcoming Sundays from schedule and set default date
  useEffect(() => {
    if (schedule && schedule.length > 0) {
      const scheduleDates = schedule
        .map((item) => item.Date)
        .filter((date) => {
          const [year, month, day] = date.split('-').map(Number);
          return new Date(year, month - 1, day).getDay() === 0;
        })
        .sort();
      setUpcomingSundays(scheduleDates);

      // Set default date if not already selected or selection is invalid
      if (!hasInitializedDefault && scheduleDates.length > 0) {
        const normalizedSelected = selectedSunday ? normalizeDate(selectedSunday) : null;
        const isValidSelection =
          normalizedSelected && scheduleDates.some((d) => normalizeDate(d) === normalizedSelected);

        if (!isValidSelection) {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const upcomingDate =
            scheduleDates.find((date) => {
              const [year, month, day] = date.split('-').map(Number);
              const dateObj = new Date(year, month - 1, day);
              dateObj.setHours(0, 0, 0, 0);
              return dateObj >= today;
            }) || scheduleDates[0];

          if (upcomingDate) {
            onSelectSunday(upcomingDate);
            setHasInitializedDefault(true);
          }
        } else {
          setHasInitializedDefault(true);
        }
      }
    } else {
      const nextSundays = getNextSundays(4);
      setUpcomingSundays(nextSundays);
      if (!hasInitializedDefault && nextSundays.length > 0 && !selectedSunday) {
        onSelectSunday(nextSundays[0]);
        setHasInitializedDefault(true);
      }
    }
  }, [schedule, hasInitializedDefault, selectedSunday, onSelectSunday]);

  // Validate selectedSunday is in schedule
  useEffect(() => {
    if (!hasInitializedDefault || !selectedSunday) return;

    if (schedule && schedule.length > 0) {
      const normalizedSelected = normalizeDate(selectedSunday);
      const isInSchedule = upcomingSundays.some((date) => normalizeDate(date) === normalizedSelected);

      if (!isInSchedule) {
        setInvalidSelectedDate(normalizedSelected);
        onSelectSunday(null);
        setSelectedSevas(new Set());
        onSevasChange?.(new Set());
      } else {
        setInvalidSelectedDate(null);
      }
    } else {
      setInvalidSelectedDate(null);
    }
  }, [hasInitializedDefault, schedule, selectedSunday, upcomingSundays, onSelectSunday, onSevasChange]);

  // Get available sevas for selected date
  const availableSevas = useMemo(() => {
    if (!schedule || schedule.length === 0 || !selectedSunday) {
      return schedule && schedule.length > 0 ? [] : eventSevas;
    }

    const normalizedSelectedDate = normalizeDate(selectedSunday);
    const scheduleItem = schedule.find((item) => normalizeDate(item.Date) === normalizedSelectedDate);

    if (scheduleItem?.Sevas && Array.isArray(scheduleItem.Sevas)) {
      return scheduleItem.Sevas.filter(
        (seva) => seva && typeof seva === 'object' && 'id' in seva && 'Title' in seva && 'Price' in seva,
      ) as Seva[];
    }

    return [];
  }, [schedule, selectedSunday, eventSevas]);

  // Check if INR is available
  const isInrAvailable = useMemo(() => {
    return availableSevas.some((seva) => seva.InrPrice !== null && seva.InrPrice > 0);
  }, [availableSevas]);

  const handleSundayClick = (sunday: string) => {
    setInvalidSelectedDate(null);
    onSelectSunday(normalizeDate(sunday));
    setTempCalendarDate('');
    setSelectedSevas(new Set());
    onSevasChange?.(new Set());
  };

  const handleCalendarDateChange = (date: string) => {
    if (!date) {
      onSelectSunday(null);
      setTempCalendarDate('');
      setSelectedSevas(new Set());
      onSevasChange?.(new Set());
      return;
    }

    setTempCalendarDate(date);
    if (isSunday(date)) {
      // Normalize date for comparison - handle both 'YYYY-MM-DD' and 'en-CA' format
      let normalizedDate = date.split('T')[0];
      // If date is in 'en-CA' format (YYYY-MM-DD), use it directly
      // Otherwise convert it
      if (!normalizedDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
        // Try to parse and reformat
        const dateObj = new Date(date);
        if (!isNaN(dateObj.getTime())) {
          normalizedDate = dateObj.toISOString().split('T')[0];
        }
      }

      // Check if the date is in the schedule dates (upcomingSundays)
      if (schedule && schedule.length > 0 && upcomingSundays.length > 0) {
        const normalizedUpcomingSundays = upcomingSundays.map((d) => {
          const normalized = d.split('T')[0];
          // Also try converting if needed
          if (!normalized.match(/^\d{4}-\d{2}-\d{2}$/)) {
            const dateObj = new Date(d);
            if (!isNaN(dateObj.getTime())) {
              return dateObj.toISOString().split('T')[0];
            }
          }
          return normalized;
        });
        const isInSchedule = normalizedUpcomingSundays.includes(normalizedDate);

        if (isInSchedule) {
          // Only update selectedSunday if date is in the schedule
          // Use the original format from upcomingSundays to maintain consistency
          const matchingDate = upcomingSundays.find((d) => {
            const normalized = d.split('T')[0];
            return normalized === normalizedDate || d === normalizedDate;
          });
          // Clear invalid date when selecting a valid date
          setInvalidSelectedDate(null);
          onSelectSunday(matchingDate || normalizedDate);
          setTempCalendarDate('');
          // Clear selected sevas when changing Sunday
          setSelectedSevas(new Set());
          if (onSevasChange) {
            onSevasChange(new Set());
          }
        } else {
          // Date is not in schedule - store it to show message but don't select it
          onSelectSunday(null);
          setInvalidSelectedDate(normalizedDate);
          setTempCalendarDate('');
          setSelectedSevas(new Set());
          if (onSevasChange) {
            onSevasChange(new Set());
          }
        }
      } else {
        onSelectSunday(normalizedDate);
        setTempCalendarDate('');
        // Clear selected sevas when changing Sunday
        setSelectedSevas(new Set());
        if (onSevasChange) {
          onSevasChange(new Set());
        }
      }
    } else {
      // Not a Sunday, clear selection
      onSelectSunday(null);
      setTempCalendarDate('');
      setSelectedSevas(new Set());
      if (onSevasChange) {
        onSevasChange(new Set());
      }
    }
  };

  const handleSevaToggle = (sevaId: number) => {
    setSelectedSevas((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(sevaId)) {
        newSet.delete(sevaId);
      } else {
        newSet.add(sevaId);
      }
      if (onSevasChange) {
        onSevasChange(newSet);
      }
      return newSet;
    });
  };

  const displayPrice = (seva: Seva): number => {
    if (selectedCurrency === 'usd') {
      return seva.Price;
    }
    return seva.InrPrice ?? 0;
  };
  const currencySymbol = selectedCurrency === 'usd' ? '$' : '₹';

  return (
    <div className={cn('w-full space-y-8', className)}>
      {/* Header */}
      <div className="text-center">
        <h3 className="mb-3 font-marcellus text-2xl font-bold text-primaryDark md:text-3xl">Select Sunday & Sevas</h3>
        <p className="mb-4 text-sm text-gray-600 md:text-base">
          Choose a Sunday and select which sevas you&apos;d like to sponsor
        </p>
        {/* Currency Selector - Centered below title */}
        {isInrAvailable && onCurrencyChange && (
          <div className="mb-4 flex items-center justify-center gap-2">
            <button
              onClick={() => onCurrencyChange('usd')}
              className={cn(
                'rounded-lg px-4 py-2 text-sm font-medium transition-all',
                selectedCurrency === 'usd'
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
              )}
            >
              USD
            </button>
            <button
              onClick={() => onCurrencyChange('inr')}
              className={cn(
                'rounded-lg px-4 py-2 text-sm font-medium transition-all',
                selectedCurrency === 'inr'
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
              )}
            >
              INR
            </button>
          </div>
        )}
      </div>

      {/* Sevas Selection - Shown at top */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between">
            <h4 className="font-marcellus text-xl font-semibold text-primaryDark md:text-2xl">Available Sevas</h4>
          </div>
          <p className="text-sm text-gray-600">
            {invalidSelectedDate
              ? `Sevas for ${formatSundayDate(invalidSelectedDate)} will be updated soon`
              : schedule && selectedSunday
                ? `Select one or more sevas for ${formatSundayDate(selectedSunday)}`
                : 'Select a Sunday below to view available sevas'}
          </p>
        </div>

        {availableSevas.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {availableSevas.map((seva, index) => {
              const isSelected = selectedSevas.has(seva.id);
              const price = displayPrice(seva);
              const sevaDate = selectedSunday || '';

              return (
                <button
                  key={`${seva.id}-${index}`}
                  onClick={() => handleSevaToggle(seva.id)}
                  className={cn(
                    'group relative overflow-hidden rounded-xl border-2 p-5 text-left transition-all duration-300',
                    'hover:scale-[1.02] hover:shadow-lg',
                    isSelected
                      ? 'border-primary bg-gradient-to-br from-primary/15 to-primary/5 shadow-md ring-2 ring-primary/20'
                      : 'border-gray-200 bg-white hover:border-primary/50 hover:bg-primary/5',
                  )}
                >
                  {/* Selected Checkmark */}
                  {isSelected && (
                    <div className="absolute right-3 top-3">
                      <div className="flex size-7 items-center justify-center rounded-full bg-primary shadow-lg">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-5 text-white"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  )}

                  {/* Seva Content */}
                  <div className="pr-10">
                    <h5
                      className={cn(
                        'mb-2 font-marcellus text-lg font-semibold',
                        isSelected ? 'text-primary' : 'text-gray-800',
                      )}
                    >
                      {seva.Title}
                    </h5>
                    {/* Show date for this seva from schedule */}
                    {schedule && sevaDate && (
                      <p className="mb-2 text-xs font-medium text-primary/80">{formatSundayDate(sevaDate)}</p>
                    )}
                    {/* Show selected Sunday if no schedule */}
                    {!schedule && selectedSunday && (
                      <p className="mb-2 text-xs font-medium text-primary/80">{formatSundayDate(selectedSunday)}</p>
                    )}
                    <div className="flex items-baseline gap-2">
                      <span className="font-marcellus text-2xl font-bold text-primary md:text-3xl">
                        {currencySymbol}
                        {price.toLocaleString()}
                      </span>
                      {selectedCurrency === 'usd' && seva.InrPrice !== null && seva.InrPrice > 0 && (
                        <span className="text-sm text-gray-500">(₹{seva.InrPrice.toLocaleString()})</span>
                      )}
                    </div>
                  </div>

                  {/* Hover Glow */}
                  {!isSelected && (
                    <div className="absolute inset-0 rounded-xl bg-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-center">
            {invalidSelectedDate ? (
              <div className="space-y-2">
                <p className="text-gray-700 font-medium">
                  Sevas for {formatSundayDate(invalidSelectedDate)} are not yet available
                </p>
                <p className="text-sm text-gray-500">
                  Please check back soon. Sevas will be updated for this date shortly.
                </p>
              </div>
            ) : schedule && schedule.length > 0 && selectedSunday ? (
              <div className="space-y-2">
                <p className="text-gray-700 font-medium">
                  Sevas for {formatSundayDate(selectedSunday)} are not yet available
                </p>
                <p className="text-sm text-gray-500">
                  Please check back soon. Sevas will be updated for this date shortly.
                </p>
              </div>
            ) : (
              <p className="text-gray-600">No sevas available.</p>
            )}
          </div>
        )}

        {/* Selected Summary */}
        {selectedSevas.size > 0 && (
          <div className="mt-6 duration-300 animate-in fade-in slide-in-from-bottom-2">
            <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {selectedSevas.size} seva{selectedSevas.size > 1 ? 's' : ''} selected
                    {selectedSunday && ` for ${formatSundayDateShort(selectedSunday)}`}
                    {!selectedSunday && ' - Please select a Sunday below'}
                  </p>
                  <p className="font-marcellus text-lg font-semibold text-primary">
                    Total: {currencySymbol}
                    {Array.from(selectedSevas)
                      .reduce((sum, id) => {
                        const seva = availableSevas.find((s) => s.id === id);
                        return sum + (seva ? displayPrice(seva) : 0);
                      }, 0)
                      .toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Calendar Section */}
      {upcomingSundays.length > 0 && (
        <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-gray-50/50 p-6 shadow-lg">
          <div className="mb-4">
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Select Sunday <span className="text-red-500">*</span>
            </label>
            <p className="mb-4 text-xs text-gray-500">Select a Sunday from the schedule below.</p>
          </div>

          <div className="hidden md:block">
            <div className="mb-6">
              <SundayDatePicker
                value={tempCalendarDate || selectedSunday || ''}
                onChange={handleCalendarDateChange}
                min={getMinSundayDate()}
                colorScheme="primary"
              />
            </div>

            <div className="grid grid-cols-4 gap-4">
              {upcomingSundays.map((sunday) => {
                // Normalize dates for comparison
                const normalizedSunday = sunday.split('T')[0];
                const normalizedSelected = selectedSunday ? selectedSunday.split('T')[0] : '';
                const isSelected = normalizedSelected === normalizedSunday;
                return (
                  <button
                    key={sunday}
                    onClick={() => handleSundayClick(sunday)}
                    className={cn(
                      'group relative overflow-hidden rounded-xl border-2 p-4 text-left transition-all duration-300',
                      'hover:scale-105 hover:shadow-lg',
                      isSelected
                        ? 'border-primary bg-gradient-to-br from-primary/20 to-primary/10 shadow-lg ring-2 ring-primary/30'
                        : 'border-gray-200 bg-white hover:border-primary/50 hover:bg-primary/5',
                    )}
                  >
                    {isSelected && (
                      <div className="absolute right-2 top-2">
                        <div className="flex size-6 items-center justify-center rounded-full bg-primary shadow-md">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="size-4 text-white"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        </div>
                      </div>
                    )}

                    <div className="pr-8">
                      <p
                        className={cn(
                          'mb-1 text-xs font-bold uppercase tracking-wider',
                          isSelected ? 'text-primary' : 'text-gray-400',
                        )}
                      >
                        Sunday
                      </p>
                      <p
                        className={cn(
                          'mb-1 font-marcellus text-2xl font-bold',
                          isSelected ? 'text-primary' : 'text-gray-800',
                        )}
                      >
                        {formatSundayDateShort(sunday)}
                      </p>
                      <p className={cn('text-xs', isSelected ? 'text-primary/80' : 'text-gray-500')}>
                        {(() => {
                          try {
                            const [year, month, day] = sunday.split('-').map(Number);
                            const date = new Date(year, month - 1, day);
                            return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
                          } catch {
                            return '';
                          }
                        })()}
                      </p>
                    </div>

                    {!isSelected && (
                      <div className="absolute inset-0 rounded-xl bg-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="block md:hidden">
            <div className="mb-4">
              <SundayDatePicker
                value={tempCalendarDate || selectedSunday || ''}
                onChange={handleCalendarDateChange}
                min={getMinSundayDate()}
                allowedDates={schedule && schedule.length > 0 ? upcomingSundays : undefined}
                colorScheme="primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {upcomingSundays.map((sunday) => {
                // Normalize dates for comparison
                const normalizedSunday = sunday.split('T')[0];
                const normalizedSelected = selectedSunday ? selectedSunday.split('T')[0] : '';
                const isSelected = normalizedSelected === normalizedSunday;
                return (
                  <button
                    key={sunday}
                    onClick={() => handleSundayClick(sunday)}
                    className={cn(
                      'rounded-lg border-2 p-3 text-left transition-all',
                      isSelected ? 'border-primary bg-primary/10 shadow-md' : 'border-gray-200 bg-white',
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className={cn('text-xs font-medium', isSelected ? 'text-primary' : 'text-gray-500')}>Sun</p>
                        <p className={cn('font-semibold', isSelected ? 'text-primary' : 'text-gray-800')}>
                          {formatSundayDateShort(sunday)}
                        </p>
                      </div>
                      {isSelected && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="size-5 text-primary"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
