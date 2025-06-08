export const formatEventDate = (startTime: string, endTime?: string | null) => {
  const start = new Date(startTime);
  const formattedStart = start.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  if (!endTime) {
    return formattedStart;
  }

  const end = new Date(endTime);
  const formattedEnd = end.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return `${formattedStart} - ${formattedEnd}`;
};

export const formatTime = (time: string) => {
  return new Date(time).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

export const isSameDay = (date1: Date, date2: Date) => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

export const isEventUpcoming = (startTime: string) => {
  const now = new Date();
  const eventDate = new Date(startTime);
  return eventDate >= now;
};

export const sortEventsByDate = (events: any[]) => {
  return [...events].sort(
    (a, b) => new Date(a.attributes.StartTime).getTime() - new Date(b.attributes.StartTime).getTime(),
  );
};
