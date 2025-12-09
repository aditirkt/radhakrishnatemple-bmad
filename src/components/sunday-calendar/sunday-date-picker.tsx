'use client';

import { useRef, useState, useEffect } from 'react';

import { cn } from '@/utils/tailwind';
import { formatSundayDate } from '@/utils/sunday-date-helper';

import { SundayCalendarPicker } from './sunday-calendar-picker';

interface SundayDatePickerProps {
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  min?: string;
  max?: string;
  allowedDates?: string[];
  colorScheme?: 'primary' | 'secondary' | 'success' | 'dark';
}

/**
 * Custom Date Picker that only allows Sunday selection
 * Non-Sunday dates are automatically corrected to the next available Sunday
 */
export const SundayDatePicker = ({
  value,
  onChange,
  error,
  min,
  max,
  allowedDates,
  colorScheme = 'primary',
}: SundayDatePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  // Close calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setIsFocused(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleCalendarChange = (dateString: string) => {
    onChange(dateString);
    setIsOpen(false);
    setIsFocused(false);
  };

  // Color scheme classes
  const colorClasses = {
    primary: {
      focus: 'border-primary text-primary',
      icon: 'text-primary',
    },
    secondary: {
      focus: 'border-secondary text-secondary',
      icon: 'text-secondary',
    },
    success: {
      focus: 'border-green-600 text-green-600',
      icon: 'text-green-600',
    },
    dark: {
      focus: 'border-blue-500 text-blue-600',
      icon: 'text-blue-500',
    },
  };

  const displayValue = value ? formatSundayDate(value) : '';

  return (
    <div ref={containerRef} className="relative flex flex-col gap-2">
      <div
        className={cn(
          'relative flex min-h-[56px] w-full cursor-pointer items-center rounded-xl border bg-white px-5 py-4 transition-all duration-200 ease-in-out',
          error ? 'border-red-500' : 'border-gray-300 hover:border-gray-400',
          (isOpen || isFocused) && !error && colorClasses[colorScheme].focus,
          (isOpen || isFocused) && 'shadow-lg ring-2 ring-blue-500/20',
        )}
        onClick={() => {
          setIsOpen(!isOpen);
          setIsFocused(true);
        }}
      >
        {/* Calendar icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={cn('mr-3 size-5', (isOpen || isFocused) ? colorClasses[colorScheme].icon : 'text-gray-500')}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>

        {/* Display formatted date */}
        <div className={cn('mr-2 flex-1 text-left', displayValue ? 'text-gray-800' : 'text-gray-400')}>
          {displayValue || 'Select a Sunday'}
        </div>

        {/* Down arrow icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={cn('ml-auto size-5 transition-transform', (isOpen || isFocused) ? colorClasses[colorScheme].icon + ' rotate-180' : 'text-gray-400')}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {/* Custom Calendar Picker - Dropdown */}
      {isOpen && (
        <div className="absolute top-full z-50 mt-2 w-full">
          <SundayCalendarPicker
            value={value}
            onChange={handleCalendarChange}
            min={min}
            max={max}
            allowedDates={allowedDates}
          />
        </div>
      )}

      {/* Helper text */}
      <p className="ml-5 mt-1 text-xs text-gray-500">
        <span className="inline-flex items-center gap-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-3 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          Select any Sunday you wish to sponsor a Seva for
        </span>
      </p>

      {/* Error message */}
      {error && <span className="ml-5 mt-1 font-satoshi text-sm text-red-500">{error}</span>}
    </div>
  );
};

