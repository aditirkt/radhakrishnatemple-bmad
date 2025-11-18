'use client';

import { ChangeEvent, useRef, useState, useEffect } from 'react';

import { cn } from '@/utils/tailwind';
import { isSunday, getNextSunday, formatSundayDate } from '@/utils/sunday-date-helper';

interface SundayDatePickerProps {
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  min?: string;
  max?: string;
  required?: boolean;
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
  required = false,
  colorScheme = 'primary',
}: SundayDatePickerProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [displayValue, setDisplayValue] = useState<string>('');

  // Update display value when value prop changes
  useEffect(() => {
    if (value && isSunday(value)) {
      setDisplayValue(formatSundayDate(value));
    } else if (value) {
      // If value is not a Sunday, find next Sunday
      const [year, month, day] = value.split('-').map(Number);
      const selectedDate = new Date(year, month - 1, day);
      const dayOfWeek = selectedDate.getDay();
      const daysUntilSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
      
      const nextSunday = new Date(selectedDate);
      nextSunday.setDate(selectedDate.getDate() + daysUntilSunday);
      const sundayString = nextSunday.toLocaleDateString('en-CA');
      setDisplayValue(formatSundayDate(sundayString));
    } else {
      setDisplayValue('');
    }
  }, [value]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedDate = e.target.value;
    
    if (!selectedDate) {
      setDisplayValue('');
      onChange('');
      return;
    }

    // Check if selected date is a Sunday
    if (isSunday(selectedDate)) {
      setDisplayValue(formatSundayDate(selectedDate));
      onChange(selectedDate);
    } else {
      // Find next Sunday from selected date
      const [year, month, day] = selectedDate.split('-').map(Number);
      const date = new Date(year, month - 1, day);
      const dayOfWeek = date.getDay();
      const daysUntilSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;
      
      const nextSunday = new Date(date);
      nextSunday.setDate(date.getDate() + daysUntilSunday);
      const sundayString = nextSunday.toLocaleDateString('en-CA');
      
      setDisplayValue(formatSundayDate(sundayString));
      onChange(sundayString);
    }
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
        <div className={cn('mr-2 flex-1 text-left', displayValue ? 'text-gray-800' : 'text-gray-400')}>
          {displayValue || 'Select a Sunday'}
        </div>

        {/* Actual date input - hidden but functional */}
        <input
          ref={inputRef}
          type="date"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          value={value || ''}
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

      {/* Helper text */}
      <p className="text-xs text-gray-500 ml-5 mt-1">
        <span className="inline-flex items-center gap-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3 w-3 text-gray-400"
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
          Only Sundays are available. Other dates will auto-select the next Sunday.
        </span>
      </p>

      {/* Error message */}
      {error && <span className="font-satoshi text-sm text-red-500 ml-5 mt-1">{error}</span>}
    </div>
  );
};

