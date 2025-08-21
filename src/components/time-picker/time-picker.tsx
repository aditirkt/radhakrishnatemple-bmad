'use client';

import { ChangeEvent, useRef, useState } from 'react';

import { cn } from '@/utils/tailwind';

interface TimePickerProps {
  value?: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  colorScheme?: 'primary' | 'secondary' | 'success' | 'dark';
}

export const TimePicker = ({
  value = '',
  onChange,
  error,
  required = true,
  colorScheme = 'primary',
}: TimePickerProps) => {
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

  // Format the display time in a more readable way
  const formatDisplayTime = (timeString: string) => {
    if (!timeString) return '';

    try {
      const [hours, minutes] = timeString.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
      return `${displayHour}:${minutes} ${ampm}`;
    } catch {
      // eslint-disable-next-line no-console
      console.error('Error formatting display time:', timeString);
      return timeString;
    }
  };

  // Get formatted time for display
  const displayTime = value ? formatDisplayTime(value) : '';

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
        {/* Clock icon */}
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
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>

        {/* Display formatted time */}
        <div className={cn('mr-2', value ? 'text-gray-800' : 'text-gray-400')}>{displayTime || 'Select a time'}</div>

        {/* Actual time input (hidden but functional) */}
        <input
          ref={inputRef}
          type="time"
          className="sr-only" // Hide visually but keep accessible
          value={value}
          onChange={handleChange}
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
