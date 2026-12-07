// HOPE's public Google calendar (bit.ly/hopegcal), linked to if its events can't be loaded
export const CALENDAR_EMBED_SRC = "https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FNew_York&showPrint=0&showTabs=0&showCalendars=0&showTz=0&src=brown.edu_nqop5180hfmpbojhvr6pamtleg%40group.calendar.google.com&color=%234285f4";

// Calendar ID for API access
export const CALENDAR_ID = "brown.edu_nqop5180hfmpbojhvr6pamtleg@group.calendar.google.com";

// Public address to the calendar in iCal format. Allows for reading of upcoming events without an API key
export const CALENDAR_ICS_SRC = "https://calendar.google.com/calendar/ical/brown.edu_nqop5180hfmpbojhvr6pamtleg%40group.calendar.google.com/public/basic.ics";

// HOPE's calendar also holds members' birthdays and leadership meetings. Events with
// these words in their title are left off the website.
export const CALENDAR_HIDDEN_EVENTS = /birthday|leadership/i;

// Number of upcoming events to display
export const NUM_UPCOMING_EVENTS = 6;

// How far the events calendar can be paged back and forward from the current month
export const CALENDAR_MONTHS_BACK = 3;
export const CALENDAR_MONTHS_AHEAD = 12;

// HOPE is in Providence, so event dates and times are always shown in Eastern time
export const CALENDAR_TIME_ZONE = "America/New_York";

// Contact details shown in the footer (placeholders from the design)
export const CONTACT_EMAIL = "Exampleemail@gmail.com";
export const CONTACT_LOCATION = "Providence, RI 02912";
export const CONTACT_PHONE = "491-XXX-XXXX";

// Links still needed from HOPE. While one is empty, its button shows but can't be clicked.
// For a Google Form, JOIN_FORM_URL is the full link ending in /viewform, not a forms.gle short link.
export const JOIN_FORM_URL = "";
export const FUND_INFO_URL = "";
export const DONATE_URL = "";

export const INSTAGRAM_URL = "https://www.instagram.com/hopeatbrown/";
// The channel of HOPE's partner RIHAP, featured on Our Story. YouTube has no @hopeatbrown.
export const YOUTUBE_URL = "https://www.youtube.com/@RIHomelessAdvocacyProject";
// Invite link from the QR code in HOPE's Fall 2026 info session
export const SLACK_URL = "https://brown-hope.slack.com/join/shared_invite/zt-1fu7hp1v9-z_ccBuzTdbN2Eg3M9wpCJg";
