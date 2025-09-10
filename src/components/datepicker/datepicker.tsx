'use client';

import { ChangeEvent, useRef, useState } from 'react';

import { cn } from '@/utils/tailwind';

interface DatePickerProps {
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  min?: string;
  max?: string;
  required?: boolean;
  colorScheme?: 'primary' | 'secondary' | 'success' | 'dark';
}

export const DatePicker = ({
  value = new Date().toLocaleDateString('en-CA'), // Use en-CA format (YYYY-MM-DD) which is timezone-safe
  onChange,
  error,
  min = new Date().toLocaleDateString('en-CA'), // Use en-CA format for min as well
  max,
  required = true,
  colorScheme = 'primary', // Default to primary color
}: DatePickerProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  // Debug logging
  console.log('DatePicker render - value:', value);
  console.log('DatePicker render - min:', min);
  console.log('DatePicker render - current local date:', new Date().toLocaleDateString('en-CA'));

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    console.log('DatePicker handleChange - raw input value:', e.target.value);

    // Parse the date string and ensure it's in local timezone
    const [year, month, day] = e.target.value.split('-').map(Number);
    const localDate = new Date(year, month - 1, day); // month is 0-indexed
    const localDateString = localDate.toLocaleDateString('en-CA');

    console.log('DatePicker handleChange - parsed components:', { year, month, day });
    console.log('DatePicker handleChange - local date object:', localDate);
    console.log('DatePicker handleChange - local date string:', localDateString);

    onChange(e.target.value); // Keep the original YYYY-MM-DD format for the input
  };

  const handleClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.showPicker();
    }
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

  // Format the display date in a more readable way
  const formatDisplayDate = (dateString: string) => {
    try {
      console.log('formatDisplayDate - input dateString:', dateString);

      // Parse the date string and ensure it's in local timezone
      const [year, month, day] = dateString.split('-').map(Number);
      const localDate = new Date(year, month - 1, day); // month is 0-indexed

      console.log('formatDisplayDate - parsed components:', { year, month, day });
      console.log('formatDisplayDate - local date object:', localDate);

      if (isNaN(localDate.getTime())) {
        console.log('formatDisplayDate - invalid date');
        return '';
      }

      const formattedDate = new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(localDate);

      console.log('formatDisplayDate - formatted result:', formattedDate);
      return formattedDate;
    } catch (error) {
      console.error('formatDisplayDate - error:', error);
      return dateString;
    }
  };

  // Get formatted date for display
  const displayDate = value ? formatDisplayDate(value) : '';

  return (
    <div className="flex flex-col gap-2">
      <div
        className={cn(
          'relative w-full cursor-pointer rounded-xl border bg-white py-4 px-5 transition-all duration-200 ease-in-out flex items-center min-h-[56px]',
          error ? 'border-red-500' : 'border-gray-300 hover:border-gray-400',
          isFocused && !error && colorClasses[colorScheme].focus,
          isFocused && 'shadow-lg ring-2 ring-blue-500/20',
        )}
        onClick={handleClick}
      >
        {/* Calendar icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={cn('h-5 w-5 mr-3', isFocused ? colorClasses[colorScheme].icon : 'text-gray-500')}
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
        <div className={cn('mr-2', value ? 'text-gray-800' : 'text-gray-400')}>{displayDate || 'Select a date'}</div>

        {/* Actual date input - Safari compatible */}
        <input
          ref={inputRef}
          type="date"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          value={value}
          onChange={handleChange}
          min={min}
          max={max}
          required={required}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          style={{
            WebkitAppearance: 'none',
            MozAppearance: 'textfield',
          }}
        />

        {/* Down arrow icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={cn('h-5 w-5 ml-auto', isFocused ? colorClasses[colorScheme].icon : 'text-gray-400')}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {/* Error message */}
      {error && <span className="font-satoshi text-sm text-red-500 ml-5 mt-1">{error}</span>}
    </div>
  );
};
