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
      className={`inline-flex items-center backdrop-blur-sm bg-white/90 text-[#2c2c2c] text-xs font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full shadow-sm border border-gray-200/50 ${className}`}
      title="Weekly Puja"
    >
      <span>Weekly Puja</span>
    </div>
  );
};
