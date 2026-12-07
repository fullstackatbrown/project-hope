import { CALENDAR_TIME_ZONE } from '@/app/constants';

// Days are 'YYYY-MM-DD' strings and months are 'YYYY-MM' strings. Both sort and
// compare correctly as text, and neither shifts with the viewer's time zone.

const dayFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: CALENDAR_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

// The Eastern-time day that a moment falls on
export function toDateKey(date: Date) {
  const parts = Object.fromEntries(dayFormat.formatToParts(date).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function addMonths(month: string, count: number) {
  const [year, monthNumber] = month.split('-').map(Number);
  return new Date(Date.UTC(year, monthNumber - 1 + count, 1)).toISOString().slice(0, 7);
}

// Weeks (Sunday to Saturday) covering a month, including days from neighboring months
export function getWeeks(month: string) {
  const [year, monthNumber] = month.split('-').map(Number);
  const leadingDays = new Date(Date.UTC(year, monthNumber - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const weekCount = Math.ceil((leadingDays + daysInMonth) / 7);

  return Array.from({ length: weekCount }, (_, week) =>
    Array.from({ length: 7 }, (_, day) =>
      new Date(Date.UTC(year, monthNumber - 1, 1 - leadingDays + week * 7 + day))
        .toISOString()
        .slice(0, 10),
    ),
  );
}
