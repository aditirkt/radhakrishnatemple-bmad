import React from 'react';

interface WeeklyPujaTagProps {
  className?: string;
}

/**
 * Simple Weekly Puja Tag component
 * Displays a clean tag indicating that an event is a weekly puja
 */
export const WeeklyPujaTag: React.FC<WeeklyPujaTagProps> = ({ className = '' }) => {
  return (
    <div
      className={`inline-flex items-center gap-1.5 bg-primary text-white text-xs font-medium px-2 py-1 rounded-full shadow-md ${className}`}
      title="Weekly Puja"
    >
      <span>Weekly Puja</span>
    </div>
  );
};
