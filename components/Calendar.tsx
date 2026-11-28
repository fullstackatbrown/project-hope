"use server";

import { google, calendar_v3 } from 'googleapis';
import { CALENDAR_EMBED_SRC, CALENDAR_ID, NUM_UPCOMING_EVENTS } from '@/app/constants';

const CALENDAR_API_KEY = process.env.CALENDAR_API_KEY;

const calendar = google.calendar({
    version: 'v3',
    auth: CALENDAR_API_KEY
});

interface MonthDay {
    month: string;
    day: string;
}

// Return the month and day given a calendar event's start field
function extractMonthAndDay(start?: calendar_v3.Schema$EventDateTime): MonthDay {
    if (!start) return {month: '', day: ''};

    const dateStr = start.dateTime || (start.date ? `${start.date}T00:00:00` : null);
    if (!dateStr) return {month: '', day: ''};

    const dateObj = new Date(dateStr);

    return {
        month: dateObj.toLocaleDateString('en-US', { month: 'short'}),
        day: dateObj.getDate().toString()
    }
}

// Upcoming events (pulled from API) sidebar and embedded Google Calendar iframe
export default async function Calendar() {
    let eventsSidebar = (
        <div className="home-section-calendar-list">
            <p>No upcoming events found.</p>
        </div>
    );

    try {
        const response = await calendar.events.list({
            calendarId: CALENDAR_ID,
            timeMin: new Date().toISOString(),
            maxResults: NUM_UPCOMING_EVENTS,
            singleEvents: true,
            orderBy: 'startTime'
        });

        const events = response.data.items || [];

        if (events.length == 0) {
            throw Error("calendar loaded but no upcoming events found.");
        }

        eventsSidebar = (
          <div className="home-section-calendar-list">
            {events.map((event, i) => {
              const {month, day} = extractMonthAndDay(event.start);

              return (
                <div className="cal-event" key={i}>
                  <div className="cal-date-box">
                    <span className="cal-date-month">{month}</span>
                    <span className="cal-date-day">{day}</span>
                  </div>
                  <div className="cal-event-info">
                    <h3>{event.summary}</h3>
                    <p>
                      {event.start?.dateTime && event.end?.dateTime && (<>
                        {new Date(event.start.dateTime).toLocaleTimeString('en-US', {
                          hour: 'numeric',
                          minute: '2-digit',
                          hour12: true
                        }) + ' - ' + (new Date(event.end.dateTime).toLocaleTimeString('en-US', {
                          hour: 'numeric',
                          minute: '2-digit',
                          hour12: true
                        }))}
                        <br/>
                      </>)}

                      {event.location && <>
                        {event.location}
                        <br/>
                      </>}

                      {event.description && <>
                        {event.description}
                      </>}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        );
    } catch (error) {
        console.error('failed to fetch calendar events: ', error);
    }

    return (
        <div className="home-section-calendar-row">
          {eventsSidebar}
          <div className="home-section-calendar-gcal relative w-full aspect-video">
            <iframe src={CALENDAR_EMBED_SRC}
                className="w-full h-full">
            </iframe>
          </div>
        </div>
    );
}
