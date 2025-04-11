'use client';
import { ChangeEvent, useRef, useState } from 'react';
import { cn } from '@/utils/tailwind';

interface DatePickerProps {
  label: string;
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  min?: string;
  max?: string;
  required?: boolean;
  colorScheme?: 'primary' | 'secondary' | 'success' | 'dark';
}

export const DatePicker = ({
  label,
  value = new Date().toISOString().split('T')[0],
  onChange,
  error,
  min = new Date().toISOString().split('T')[0],
  max,
  required = true,
  colorScheme = 'primary', // Default to primary color
}: DatePickerProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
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
      focus: 'border-gray-800 text-gray-800',
      icon: 'text-gray-800',
    },
  };

  // Format the display date in a more readable way
  const formatDisplayDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return '';

      return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(date);
    } catch (e) {
      return dateString;
    }
  };

  // Get formatted date for display
  const displayDate = value ? formatDisplayDate(value) : '';

  return (
    <div className="flex flex-col gap-2">
      <div
        className={cn(
          'relative w-full cursor-pointer rounded-[56px] border bg-white py-3.5 px-5 transition-all duration-200 ease-in-out flex items-center',
          error ? 'border-red-500' : 'border-dark-beige hover:border-gray-400',
          isFocused && !error && colorClasses[colorScheme].focus,
          isFocused && 'shadow-sm',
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

        {/* Actual date input (hidden but functional) */}
        <input
          ref={inputRef}
          type="date"
          className="sr-only" // Hide visually but keep accessible
          value={value}
          onChange={handleChange}
          min={min}
          max={max}
          required={required}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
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
