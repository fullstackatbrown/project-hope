import { google, calendar_v3 } from 'googleapis';
import {
  CALENDAR_EMBED_SRC,
  CALENDAR_HIDDEN_EVENTS,
  CALENDAR_ID,
  CALENDAR_MONTHS_AHEAD,
  CALENDAR_MONTHS_BACK,
  CALENDAR_TIME_ZONE,
  NUM_UPCOMING_EVENTS,
} from '@/app/constants';
import ButtonLink from './ButtonLink';
import CalendarMonth, { type CalendarEvent } from './CalendarMonth';
import { addMonths, toDateKey } from './calendar-dates';

const calendar = google.calendar({
  version: 'v3',
  auth: process.env.CALENDAR_API_KEY,
});

function formatTime(dateTime: string) {
  return new Date(dateTime).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: CALENDAR_TIME_ZONE,
  });
}

// Convert a Google event to the plain fields the page shows
function toCalendarEvent(event: calendar_v3.Schema$Event): CalendarEvent | null {
  const { start, end } = event;
  const startsAt = start?.dateTime ?? start?.date;
  if (!startsAt) return null;

  const base = {
    id: event.id ?? startsAt,
    title: event.summary ?? 'Untitled event',
    url: event.htmlLink ?? '',
    location: event.location ?? '',
    // Google descriptions can contain HTML. Links are left out, since HOPE's are to
    // internal documents and Zoom rooms.
    details: (event.description ?? '')
      .replace(/<a\b[^>]*>[\s\S]*?<\/a>|https?:\/\/[^\s<]+/gi, ' ')
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .trim(),
  };

  if (start?.dateTime) {
    const endsAt = end?.dateTime ?? start.dateTime;
    // An event ending at midnight belongs to the day before
    const lastMoment = Math.max(Date.parse(start.dateTime), Date.parse(endsAt) - 1);
    return {
      ...base,
      firstDay: toDateKey(new Date(start.dateTime)),
      lastDay: toDateKey(new Date(lastMoment)),
      endsAt: Date.parse(endsAt),
      time: `${formatTime(start.dateTime)} - ${formatTime(endsAt)}`,
    };
  }

  // All-day events use plain dates, and their end date is the day after the last day
  const dayAfter = Date.parse(`${end?.date ?? startsAt}T00:00:00Z`);
  const lastDay = new Date(dayAfter - 1).toISOString().slice(0, 10);
  return {
    ...base,
    firstDay: startsAt,
    lastDay: lastDay < startsAt ? startsAt : lastDay,
    endsAt: dayAfter,
    time: '',
  };
}

async function fetchEvents(firstMonth: string, lastMonth: string) {
  try {
    const response = await calendar.events.list({
      calendarId: CALENDAR_ID,
      // Pad by a week each side, because the grid shows days from neighboring months
      timeMin: new Date(Date.parse(`${firstMonth}-01`) - 7 * 86_400_000).toISOString(),
      timeMax: new Date(Date.parse(`${addMonths(lastMonth, 1)}-01`) + 7 * 86_400_000).toISOString(),
      maxResults: 2500,
      singleEvents: true,
      orderBy: 'startTime',
    });
    return (response.data.items ?? [])
      .filter((event) => !CALENDAR_HIDDEN_EVENTS.test(event.summary ?? ''))
      .map(toCalendarEvent)
      .filter((event) => event !== null);
  } catch (error) {
    console.error('failed to fetch calendar events: ', error instanceof Error ? error.message : error);
    return null;
  }
}

// Upcoming events sidebar and month grid, both filled from the Google Calendar API.
// They have no wrapper, so that .home-calendar can place them around its heading.
// If the API is unavailable, the grid is replaced by a link to Google Calendar. Its
// embed isn't used because it would show the events hidden from this site.
export default async function Calendar() {
  const now = new Date();
  const today = toDateKey(now);
  const firstMonth = addMonths(today.slice(0, 7), -CALENDAR_MONTHS_BACK);
  const lastMonth = addMonths(today.slice(0, 7), CALENDAR_MONTHS_AHEAD);

  const events = await fetchEvents(firstMonth, lastMonth);
  const upcoming = (events ?? [])
    .filter((event) => event.endsAt > now.getTime())
    .slice(0, NUM_UPCOMING_EVENTS);

  return (
    <>
      <ul className="cal-upcoming" data-reveal="stagger" aria-label="Upcoming events">
        {events && upcoming.length === 0 && <li className="body-text">No upcoming events found.</li>}
        {upcoming.map((event) => {
          const date = new Date(`${event.firstDay}T00:00:00Z`);
          return (
            <li className="cal-event" key={event.id}>
              <div className="cal-date-box">
                <span className="cal-date-month">
                  {date.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' })}
                </span>
                <span className="cal-date-day">{date.getUTCDate()}</span>
              </div>
              <div className="cal-event-info">
                <h3>{event.title}</h3>
                <p>
                  {[event.time, event.location].filter(Boolean).join(', ')}
                  {event.details && <span className="cal-event-details">{event.details}</span>}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      {events ? (
        <CalendarMonth
          events={events}
          initialToday={today}
          firstMonth={firstMonth}
          lastMonth={lastMonth}
        />
      ) : (
        <div className="cal-unavailable">
          <p className="body-text">Our calendar can’t be loaded right now.</p>
          <ButtonLink href={CALENDAR_EMBED_SRC}>Open it in Google Calendar</ButtonLink>
        </div>
      )}
    </>
  );
}
