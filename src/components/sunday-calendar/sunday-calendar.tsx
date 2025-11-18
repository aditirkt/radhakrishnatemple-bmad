'use client';

import { useState, useEffect, useMemo } from 'react';

import { cn } from '@/utils/tailwind';
import { getNextSundays, formatSundayDate, formatSundayDateShort, isSunday, getMinSundayDate } from '@/utils/sunday-date-helper';

import { SundayDatePicker } from './sunday-date-picker';

interface Seva {
  id: number;
  Title: string;
  Price: number;
  InrPrice: number;
}

interface SundayCalendarProps {
  selectedSunday: string | null;
  onSelectSunday: (sunday: string) => void;
  eventSevas: Seva[];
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
export const SundayCalendar = ({
  selectedSunday,
  onSelectSunday,
  eventSevas,
  selectedCurrency = 'usd',
  onCurrencyChange,
  onSevasChange,
  className,
}: SundayCalendarProps) => {
  const [upcomingSundays, setUpcomingSundays] = useState<string[]>([]);
  const [selectedSevas, setSelectedSevas] = useState<Set<number>>(new Set());
  const [tempCalendarDate, setTempCalendarDate] = useState<string>('');

  // Initialize upcoming Sundays
  useEffect(() => {
    setUpcomingSundays(getNextSundays(12)); // Get next 12 Sundays
  }, []);

  // Reset selected sevas when Sunday changes
  useEffect(() => {
    setSelectedSevas(new Set());
  }, [selectedSunday]);

  // Get available sevas for Weekly Satsang (Mahaprasad, Fruits & Flowers, Aarti)
  // Ensure exactly one seva per category to prevent duplicates
  const availableSevas = useMemo(() => {
    // First, deduplicate by ID in case same seva appears multiple times
    const uniqueById = new Map<number, typeof eventSevas[0]>();
    eventSevas.forEach((seva) => {
      if (!uniqueById.has(seva.id)) {
        uniqueById.set(seva.id, seva);
      }
    });
    const deduplicatedSevas = Array.from(uniqueById.values());
    
    // Map to store one seva per category
    const categorySevas = new Map<string, typeof eventSevas[0]>();
    const foundIds = new Set<number>();
    
    // First, find Mahaprasad seva
    const mahaprasad = deduplicatedSevas.find((seva) => 
      seva.Title?.toLowerCase().includes('mahaprasad') && !foundIds.has(seva.id)
    );
    if (mahaprasad) {
      categorySevas.set('mahaprasad', mahaprasad);
      foundIds.add(mahaprasad.id);
    }
    
    // Then, find Fruits & Flowers seva (prefer ones with both words)
    const fruitsFlowers = deduplicatedSevas.find((seva) => {
      const titleLower = seva.Title?.toLowerCase() || '';
      return (
        !foundIds.has(seva.id) && 
        (titleLower.includes('fruits') && titleLower.includes('flowers'))
      );
    }) || deduplicatedSevas.find((seva) => {
      const titleLower = seva.Title?.toLowerCase() || '';
      return !foundIds.has(seva.id) && (titleLower.includes('fruits') || titleLower.includes('flowers'));
    });
    if (fruitsFlowers) {
      categorySevas.set('fruits & flowers', fruitsFlowers);
      foundIds.add(fruitsFlowers.id);
    }
    
    // Finally, find Aarti seva
    const aarti = deduplicatedSevas.find((seva) => 
      seva.Title?.toLowerCase().includes('aarti') && !foundIds.has(seva.id)
    );
    if (aarti) {
      categorySevas.set('aarti', aarti);
      foundIds.add(aarti.id);
    }
    
    return Array.from(categorySevas.values());
  }, [eventSevas]);

  // Check if INR is available
  const isInrAvailable = useMemo(() => {
    return availableSevas.some((seva) => seva.InrPrice > 0);
  }, [availableSevas]);

  const handleSundayClick = (sunday: string) => {
    onSelectSunday(sunday);
    setTempCalendarDate('');
  };

  const handleCalendarDateChange = (date: string) => {
    setTempCalendarDate(date);
    if (isSunday(date)) {
      onSelectSunday(date);
      setTempCalendarDate('');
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
      // Notify parent component of seva selection changes
      if (onSevasChange) {
        onSevasChange(newSet);
      }
      return newSet;
    });
  };

  const displayPrice = (seva: Seva) => selectedCurrency === 'usd' ? seva.Price : seva.InrPrice;
  const currencySymbol = selectedCurrency === 'usd' ? '$' : '₹';

  // Custom date input that only allows Sundays
  const handleDateInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const date = e.target.value;
    if (date && isSunday(date)) {
      onSelectSunday(date);
      setTempCalendarDate('');
    } else if (date) {
      // Find next Sunday from selected date
      const [year, month, day] = date.split('-').map(Number);
      const selectedDate = new Date(year, month - 1, day);
      const dayOfWeek = selectedDate.getDay();
      const daysUntilSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
      
      const nextSunday = new Date(selectedDate);
      nextSunday.setDate(selectedDate.getDate() + daysUntilSunday);
      const sundayString = nextSunday.toLocaleDateString('en-CA');
      
      onSelectSunday(sundayString);
      setTempCalendarDate('');
    }
  };

  return (
    <div className={cn('w-full space-y-8', className)}>
      {/* Header */}
      <div className="text-center">
        <h3 className="mb-3 font-marcellus text-2xl font-bold text-primaryDark md:text-3xl">
          Select Sunday & Sevas
        </h3>
        <p className="mb-4 text-sm text-gray-600 md:text-base">
          Choose a Sunday and select which sevas you'd like to sponsor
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

      {/* Calendar Section */}
      <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-white to-gray-50/50 p-6 shadow-lg">
        <div className="mb-4">
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Select Sunday <span className="text-red-500">*</span>
          </label>
          <p className="mb-4 text-xs text-gray-500">
            Only Sundays are available for selection. Other dates will automatically select the next available Sunday.
          </p>
        </div>

        {/* Desktop: Sunday Cards Grid */}
        <div className="hidden md:block">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {upcomingSundays.map((sunday) => {
              const isSelected = selectedSunday === sunday;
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
                  {/* Selected Indicator */}
                  {isSelected && (
                    <div className="absolute right-2 top-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary shadow-md">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 text-white"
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

                  {/* Date Content */}
                  <div className="pr-8">
                    <p className={cn('mb-1 text-xs font-bold uppercase tracking-wider', isSelected ? 'text-primary' : 'text-gray-400')}>
                      Sunday
                    </p>
                    <p className={cn('mb-1 font-marcellus text-2xl font-bold', isSelected ? 'text-primary' : 'text-gray-800')}>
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

                  {/* Hover Glow Effect */}
                  {!isSelected && (
                    <div className="absolute inset-0 rounded-xl bg-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Calendar Picker Alternative */}
          <div className="mt-6 flex items-center justify-between rounded-lg border border-gray-200 bg-white p-4">
            <div>
              <p className="text-sm font-medium text-gray-700">Or use calendar:</p>
              <p className="text-xs text-gray-500">Click any date - will auto-select next Sunday</p>
            </div>
            <div className="w-64">
              <SundayDatePicker
                value={tempCalendarDate || selectedSunday || ''}
                onChange={handleCalendarDateChange}
                min={getMinSundayDate()}
                required={false}
                colorScheme="primary"
              />
            </div>
          </div>
        </div>

        {/* Mobile: Compact Sunday List + Calendar */}
        <div className="block md:hidden">
          {/* Quick Select Sundays */}
          <div className="mb-4 grid grid-cols-2 gap-2">
            {upcomingSundays.slice(0, 4).map((sunday) => {
              const isSelected = selectedSunday === sunday;
              return (
                <button
                  key={sunday}
                  onClick={() => handleSundayClick(sunday)}
                  className={cn(
                    'rounded-lg border-2 p-3 text-left transition-all',
                    isSelected
                      ? 'border-primary bg-primary/10 shadow-md'
                      : 'border-gray-200 bg-white',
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
                        className="h-5 w-5 text-primary"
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

          {/* Mobile Calendar */}
          <SundayDatePicker
            value={tempCalendarDate || selectedSunday || ''}
            onChange={handleCalendarDateChange}
            min={getMinSundayDate()}
            required={false}
            colorScheme="primary"
          />
        </div>
      </div>

      {/* Sevas Selection - Only show when Sunday is selected */}
      {selectedSunday && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
            <div className="mb-6">
              <div className="mb-2 flex items-center justify-between">
                <h4 className="font-marcellus text-xl font-semibold text-primaryDark md:text-2xl">
                  Available Sevas for {formatSundayDate(selectedSunday)}
                </h4>
              </div>
              <p className="text-sm text-gray-600">Select one or more sevas to sponsor for this Sunday</p>
            </div>

            {availableSevas.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {availableSevas.map((seva) => {
                  const isSelected = selectedSevas.has(seva.id);
                  const price = displayPrice(seva);

                  return (
                    <button
                      key={seva.id}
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
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary shadow-lg">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-5 w-5 text-white"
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
                        <h5 className={cn('mb-2 font-marcellus text-lg font-semibold', isSelected ? 'text-primary' : 'text-gray-800')}>
                          {seva.Title}
                        </h5>
                        <div className="flex items-baseline gap-2">
                          <span className="font-marcellus text-2xl font-bold text-primary md:text-3xl">
                            {currencySymbol}
                            {price.toLocaleString()}
                          </span>
                          {selectedCurrency === 'usd' && seva.InrPrice > 0 && (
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
                <p className="text-gray-600">No sevas available for this Sunday.</p>
              </div>
            )}

            {/* Selected Summary */}
            {selectedSevas.size > 0 && (
              <div className="mt-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600">
                        {selectedSevas.size} seva{selectedSevas.size > 1 ? 's' : ''} selected for {formatSundayDateShort(selectedSunday)}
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
        </div>
      )}

      {/* Selected Sunday Display (when no sevas selected yet) */}
      {selectedSunday && selectedSevas.size === 0 && (
        <div className="animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-center">
            <p className="text-sm font-medium text-gray-600">Selected Sunday:</p>
            <p className="font-marcellus text-lg font-semibold text-primary">{formatSundayDate(selectedSunday)}</p>
            <p className="mt-2 text-xs text-gray-500">Please select one or more sevas above</p>
          </div>
        </div>
      )}
    </div>
  );
};

