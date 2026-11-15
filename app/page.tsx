import Image from 'next/image';
import Link from 'next/link';
import Header from "@/components/Header";

import teamImage from '../public/team-image-1.png'
import siteLogo from '../public/site-logo.png'

const upcomingEvents = [
  { month: 'Sep', day: '30' },
  { month: 'Oct', day: '3' },
  { month: 'Oct', day: '7' },
  { month: 'Oct', day: '10' },
  { month: 'Oct', day: '14' },
  { month: 'Oct', day: '17' },
];

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'];

// October 2026 — Oct 1 falls on a Thursday; leading cells are late September.
const calendarWeeks = [
  [27, 28, 29, 30, 1, 2, 3],
  [4, 5, 6, 7, 8, 9, 10],
  [11, 12, 13, 14, 15, 16, 17],
  [18, 19, 20, 21, 22, 23, 24],
  [25, 26, 27, 28, 29, 30, 31],
];

export default function Home() {
  return (
    <div className="page-home">
      <Header />
      <div className="home-top-gradient"></div>
      <div className="home-section home-section-1">
        <div className="home-section-1-text">
          <h1>HOPE at Brown</h1>
          <p>Housing Opportunities for People Everywhere (HOPE) is a student-run organization at Brown University working to fight for housing justice in Providence and Rhode Island.</p>
          <Link href="/about" className="learn-more-btn">
            Learn More About Us
          </Link>
        </div>
        <div className="home-team-image">
          <Image
            src={teamImage}
            alt="HOPE Team"
            priority
          />
          <div className="home-team-image-filter"></div>
        </div>
      </div>
      <div className="home-section home-section-2">
        <div className="home-mission">
          <div className="home-mission-col">
            <h2 className="home-mission-heading">Our Mission</h2>
          </div>
          <div className="home-mission-body">
            <p>
              We aim to serve the community in Providence and Rhode Island and
              address the structural issues surrounding homelessness and poverty.
              Through direct outreach, advocacy, service and education, we are
              committed to fighting towards a society in which no citizen experiences
              the hardships of hunger, homelessness, and poverty.
            </p>
            <ul className="home-mission-topics">
              <li>Example topic 1</li>
              <li>Example topic 2</li>
              <li>Example topic 3</li>
            </ul>
          </div>
        </div>
        <div className="home-news">
          <h2 className="home-news-heading">News &amp; Updates</h2>
          <div className="home-news-row">
            <div className="home-news-panel">
              <div className="home-news-col">
                <p className="home-news-eyebrow">Advocacy / Update</p>
                <h3 className="home-news-title">Text</h3>
                <p className="home-news-body">
                  Texts about advocay events Texts about advocay eventsTexts about
                  advocay eventsTexts about advocay events Texts about advocay events
                  Texts about advocay eventsTexts about advocay events Texts about
                  advocay events
                </p>
              </div>
              <div className="home-news-col">
                <p className="home-news-eyebrow">Club / Resource</p>
                <h3 className="home-news-title">Text</h3>
                <p className="home-news-body">
                  Texts about advocay events Texts about advocay eventsTexts about
                  advocay eventsTexts about advocay events Texts about advocay events
                  Texts about advocay eventsTexts about advocay events Texts about
                  advocay events
                </p>
              </div>
              <div className="home-news-col">
                <p className="home-news-eyebrow">Volunteering / Update</p>
                <h3 className="home-news-title">Texts</h3>
                <p className="home-news-body">
                  Texts about advocay events Texts about advocay eventsTexts about
                  advocay eventsTexts about advocay events Texts about advocay events
                  Texts about advocay eventsTexts about advocay events Texts about
                  advocay events
                </p>
              </div>
            </div>
            <div className="home-news-signup">
              <h3 className="home-news-signup-heading">Sign up for our newsletter!</h3>
              <label className="home-news-signup-label" htmlFor="newsletter-email">
                Email address
              </label>
              <div className="home-news-input">
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="you@university.edu"
                />
                <button type="submit" aria-label="Subscribe">&#8594;</button>
              </div>
              <p className="home-news-signup-note">Stay connected. Make a difference.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="home-section home-calendar">
        <h2 className="home-calendar-heading">Events Calendar</h2>
        <div className="home-calendar-row">
          <div className="home-calendar-list">
            {upcomingEvents.map((event, i) => (
              <div className="cal-event" key={i}>
                <div className="cal-date-box">
                  <span className="cal-date-month">{event.month}</span>
                  <span className="cal-date-day">{event.day}</span>
                </div>
                <div className="cal-event-info">
                  <h3>Event name</h3>
                  <p>
                    Time, Location
                    <br />
                    Details
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="home-calendar-grid-wrap">
            <div className="cal-toolbar">
              <button type="button" className="cal-today">Today</button>
              <button type="button" className="cal-nav" aria-label="Previous month">&#8249;</button>
              <button type="button" className="cal-nav" aria-label="Next month">&#8250;</button>
              <span className="cal-month-label">October 2026</span>
            </div>
            <div className="cal-grid">
              {weekdays.map((d) => (
                <div className="cal-weekday" key={d}>{d}</div>
              ))}
              {calendarWeeks.map((week, wi) =>
                week.map((day, di) => {
                  const hasEvent = di === 3 || di === 6;
                  const isToday = wi === 4 && di === 1;
                  return (
                    <div
                      className={`cal-cell${isToday ? ' cal-cell-today' : ''}`}
                      key={`${wi}-${di}`}
                    >
                      <span className="cal-cell-date">{day}</span>
                      {hasEvent && (
                        <span className="cal-cell-event">
                          <span className="cal-cell-dot" />
                          Event name
                        </span>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
      <footer className="home-footer">
        <div className="home-footer-brand">
          <div className="home-footer-logo">
            <Image src={siteLogo} alt="HOPE Logo" />
          </div>
          <span className="home-footer-brand-name">HOPE at Brown</span>
        </div>
        <div className="home-footer-contact">
          <p>
            <svg className="home-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            Exampleemail@gmail.com
          </p>
          <p>
            <svg className="home-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            Providence, RI 02912
          </p>
          <p>
            <svg className="home-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L19 16l-2 3a2 2 0 0 1-2 .5A16 16 0 0 1 4.5 8 2 2 0 0 1 5 4Z" />
            </svg>
            491-XXX-XXXX
          </p>
        </div>
        <nav className="home-footer-links">
          <Link href="/news">NEWS</Link>
          <Link href="/join">Get Involved</Link>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Our Instagram</a>
          <Link href="/contact">Contact Us</Link>
        </nav>
      </footer>
    </div>
  );
}