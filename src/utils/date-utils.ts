import { format, parseISO, isAfter, isBefore, isSameDay } from 'date-fns';

import { EventData } from '@/types/event';

export const formatEventDate = (startTime: string | Date, endTime?: string | null): string => {
  const start = typeof startTime === 'string' ? parseISO(startTime) : startTime;
  const formattedStart = format(start, 'MMMM d, yyyy');

  if (!endTime) {
    return formattedStart;
  }

  const end = parseISO(endTime);
  const formattedEnd = format(end, 'MMMM d, yyyy');

  return `${formattedStart} - ${formattedEnd}`;
};

export const formatTime = (time: string | Date): string => {
  const parsedTime = typeof time === 'string' ? parseISO(time) : time;
  return format(parsedTime, 'h:mm a');
};

export const isEventUpcoming = (event: EventData): boolean => {
  const now = new Date();
  const eventDate = parseISO(event.StartTime);
  return isAfter(eventDate, now) || isSameDay(eventDate, now);
};

export const sortEventsByDate = (events: EventData[]): EventData[] => {
  return [...events].sort((a, b) => {
    const dateA = parseISO(a.StartTime);
    const dateB = parseISO(b.StartTime);
    return isBefore(dateA, dateB) ? -1 : isAfter(dateA, dateB) ? 1 : 0;
  });
};
