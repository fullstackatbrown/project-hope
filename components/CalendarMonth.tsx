'use client';

import Image from 'next/image';
import { useState, useSyncExternalStore } from 'react';

import { addMonths, getWeeks, toDateKey } from './calendar-dates';
import nextIcon from '../public/icons/cal-next.svg'
import previousIcon from '../public/icons/cal-prev.svg'

export type CalendarEvent = {
  id: string;
  title: string;
  url: string;
  location: string;
  details: string;
  firstDay: string;
  lastDay: string;
  endsAt: number;
  time: string;
};

type CalendarMonthProps = {
  events: CalendarEvent[];
  initialToday: string;
  firstMonth: string;
  lastMonth: string;
};

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'];
const subscribe = () => () => {};

export default function CalendarMonth({ events, initialToday, firstMonth, lastMonth }: CalendarMonthProps) {
  // The page is cached, so take today's date from the browser once it loads
  const today = useSyncExternalStore(subscribe, () => toDateKey(new Date()), () => initialToday);
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const month = selectedMonth ?? today.slice(0, 7);

  const monthLabel = new Date(`${month}-01T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

  return (
    <div className="cal-month">
      <div className="cal-toolbar">
        <button type="button" className="cal-today" onClick={() => setSelectedMonth(null)}>
          Today
        </button>
        <button
          type="button"
          className="cal-nav"
          aria-label="Previous month"
          disabled={month <= firstMonth}
          onClick={() => setSelectedMonth(addMonths(month, -1))}
        >
          <Image src={previousIcon} alt="" />
        </button>
        <button
          type="button"
          className="cal-nav"
          aria-label="Next month"
          disabled={month >= lastMonth}
          onClick={() => setSelectedMonth(addMonths(month, 1))}
        >
          <Image src={nextIcon} alt="" />
        </button>
        <span className="cal-month-label" aria-live="polite">{monthLabel}</span>
      </div>
      <table className="cal-grid" aria-label={`Events in ${monthLabel}`}>
        <thead>
          <tr>
            {weekdays.map((day) => <th key={day} scope="col">{day}</th>)}
          </tr>
        </thead>
        <tbody>
          {getWeeks(month).map((week) => (
            <tr key={week[0]}>
              {week.map((day) => (
                <td
                  key={day}
                  className={day === today ? 'cal-cell-today' : day > today ? 'cal-cell-future' : undefined}
                  aria-current={day === today ? 'date' : undefined}
                >
                  <span className="cal-cell-date">{Number(day.slice(8))}</span>
                  {events
                    .filter((event) => event.firstDay <= day && day <= event.lastDay)
                    .map((event) => (
                      <a
                        key={event.id}
                        className="cal-chip"
                        href={event.url || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={[event.title, event.time, event.location].filter(Boolean).join('\n')}
                      >
                        <span>{event.title}</span>
                      </a>
                    ))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
