'use client';

import { useState, useMemo } from 'react';

import { cn } from '@/utils/tailwind';
import { getNextSunday } from '@/utils/sunday-date-helper';

interface SundayCalendarPickerProps {
  value?: string;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
  allowedDates?: string[];
}

/**
 * Custom Calendar Picker that only allows Sunday selection
 * Non-Sunday dates are greyed out and not selectable
 */
export const SundayCalendarPicker = ({
  value,
  onChange,
  min,
  max,
  allowedDates,
}: SundayCalendarPickerProps) => {
  const [currentMonth, setCurrentMonth] = useState(() => {
    if (value) {
      const [year, month] = value.split('-').map(Number);
      return new Date(year, month - 1, 1);
    }
    const nextSunday = getNextSunday();
    return new Date(nextSunday.getFullYear(), nextSunday.getMonth(), 1);
  });

  // Get all days in the current month
  const monthDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: Array<{ date: Date; isSunday: boolean; isCurrentMonth: boolean; isSelected: boolean; isDisabled: boolean }> = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push({
        date: new Date(year, month, -startingDayOfWeek + i + 1),
        isSunday: false,
        isCurrentMonth: false,
        isSelected: false,
        isDisabled: true,
      });
    }

    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateString = date.toLocaleDateString('en-CA');
      const isSundayDay = date.getDay() === 0;
      const isSelected = value === dateString;
      
      // Check if date is disabled (before min or after max, or not in allowedDates)
      let isDisabled = !isSundayDay;
      if (min) {
        const minDate = new Date(min);
        minDate.setHours(0, 0, 0, 0);
        if (date < minDate) {
          isDisabled = true;
        }
      }
      if (max) {
        const maxDate = new Date(max);
        maxDate.setHours(23, 59, 59, 999);
        if (date > maxDate) {
          isDisabled = true;
        }
      }
      // If allowedDates is provided, only allow dates in that list
      if (allowedDates && allowedDates.length > 0 && isSundayDay && !isDisabled) {
        const normalizedDateString = dateString.split('T')[0];
        const isAllowed = allowedDates.some((allowedDate) => {
          const normalizedAllowed = allowedDate.split('T')[0];
          return normalizedAllowed === normalizedDateString;
        });
        if (!isAllowed) {
          isDisabled = true;
        }
      }

      days.push({
        date,
        isSunday: isSundayDay,
        isCurrentMonth: true,
        isSelected,
        isDisabled,
      });
    }

    // Fill remaining cells to complete the grid (6 rows x 7 days = 42 cells)
    const remainingCells = 42 - days.length;
    for (let day = 1; day <= remainingCells; day++) {
      days.push({
        date: new Date(year, month + 1, day),
        isSunday: false,
        isCurrentMonth: false,
        isSelected: false,
        isDisabled: true,
      });
    }

    return days;
  }, [currentMonth, value, min, max, allowedDates]);

  const handleDayClick = (day: { date: Date; isSunday: boolean; isDisabled: boolean }) => {
    if (!day.isDisabled && day.isSunday) {
      const dateString = day.date.toLocaleDateString('en-CA');
      onChange(dateString);
    }
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const goToPreviousYear = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear() - 1, currentMonth.getMonth(), 1));
  };

  const goToNextYear = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear() + 1, currentMonth.getMonth(), 1));
  };

  const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const today = new Date();
  const todayString = today.toLocaleDateString('en-CA');

  const handleToday = () => {
    const nextSunday = getNextSunday();
    const sundayString = nextSunday.toLocaleDateString('en-CA');
    onChange(sundayString);
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className="w-full bg-white border border-gray-300 rounded shadow-lg" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Month/Year Selector - Native Style */}
      <div className="flex items-center justify-center gap-1.5 p-2 border-b border-gray-200">
        <button
          onClick={goToPreviousMonth}
          className="p-0.5 hover:bg-gray-100 rounded"
          type="button"
          aria-label="Previous month"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-3 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="flex items-center gap-0.5">
          <span className="text-xs font-medium text-gray-900">{monthName}</span>
          <div className="flex flex-col">
            <button
              onClick={goToNextYear}
              className="p-0 hover:bg-gray-100 rounded"
              type="button"
              aria-label="Next year"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-2.5 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </button>
            <button
              onClick={goToPreviousYear}
              className="p-0 hover:bg-gray-100 rounded"
              type="button"
              aria-label="Previous year"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-2.5 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        </div>
        <button
          onClick={goToNextMonth}
          className="p-0.5 hover:bg-gray-100 rounded"
          type="button"
          aria-label="Next month"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-3 text-gray-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Week Day Headers - Native Style */}
      <div className="grid grid-cols-7 border-b border-gray-200">
        {weekDays.map((day, idx) => (
          <div key={idx} className="p-1 text-center text-[10px] font-normal text-gray-600">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid - Native Style */}
      <div className="grid grid-cols-7">
        {monthDays.map((day, index) => {
          const dateString = day.date.toLocaleDateString('en-CA');
          const isClickable = day.isSunday && !day.isDisabled && day.isCurrentMonth;
          const isToday = dateString === todayString && day.isCurrentMonth;

          return (
            <button
              key={`${dateString}-${index}`}
              onClick={() => handleDayClick(day)}
              disabled={!isClickable}
              className={cn(
                'relative p-1.5 text-xs text-center transition-colors',
                !day.isCurrentMonth && 'text-gray-300',
                day.isCurrentMonth && !day.isSunday && 'text-gray-300 cursor-not-allowed',
                day.isCurrentMonth && day.isSunday && !day.isDisabled && 'text-gray-900 cursor-pointer hover:bg-blue-50',
                day.isDisabled && 'cursor-not-allowed',
                day.isSelected && 'bg-blue-600 text-white hover:bg-blue-700',
                day.isSelected && 'font-medium',
                isToday && !day.isSelected && 'ring-1 ring-blue-600',
              )}
              type="button"
            >
              {day.date.getDate()}
            </button>
          );
        })}
      </div>

      {/* Clear and Today Buttons - Native Style */}
      <div className="flex items-center justify-between p-1.5 border-t border-gray-200">
        <button
          onClick={handleClear}
          className="px-2 py-1 text-[10px] text-gray-700 hover:bg-gray-100 rounded"
          type="button"
        >
          Clear
        </button>
        <p className="text-[10px] text-gray-500 px-1.5 text-center flex-1">
          Select any Sunday you wish to sponsor a Seva for
        </p>
        <button
          onClick={handleToday}
          className="px-2 py-1 text-[10px] text-gray-700 hover:bg-gray-100 rounded"
          type="button"
        >
          Today
        </button>
      </div>
    </div>
  );
};

