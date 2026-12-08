// Starting content for the home page, Join Us page and contact details. Like the
// other *-content.ts files, it is copied into Sanity by `npm run cms:seed` and shown
// when Sanity isn't set up. Once the CMS is live, edit content at /studio instead.
import type { StaticImageData } from 'next/image';

import teamImage from '../public/hope-team.jpg'

export type HomeContent = {
  heroTitle: string;
  heroText: string;
  heroPhoto?: StaticImageData;
  heroPhotoAlt?: string;
  mission: string;
  supportText: string;
};

export type JoinContent = {
  formText: string;
  eventsText: string;
  mailingListText: string;
  donateText: string;
  // While one of these is missing, its button shows but can't be clicked
  formUrl?: string;
  fundInfoUrl?: string;
  donateUrl?: string;
};

export type SiteSettings = {
  email?: string;
  location?: string;
  phone?: string;
  instagramUrl?: string;
  youtubeUrl?: string;
  slackUrl?: string;
};

export const defaultHome: HomeContent = {
  heroTitle: 'HOPE at Brown',
  heroText:
    'Housing Opportunities for People Everywhere (HOPE) is a student-run organization at Brown University working to fight for housing justice in Providence and Rhode Island.',
  heroPhoto: teamImage,
  heroPhotoAlt: 'HOPE members standing together at the front of a classroom',
  mission:
    'We aim to serve the community in Providence and Rhode Island and address the structural issues surrounding homelessness and poverty. Through direct outreach, advocacy, service and education, we are committed to fighting towards a society in which no citizen experiences the hardships of hunger, homelessness, and poverty.',
  supportText:
    'Visit our resources page to find services and organizations available here in Rhode Island.',
};

// The form, fund and donation links are still needed from HOPE
export const defaultJoin: JoinContent = {
  formText:
    'Interested in our work and want to get involved? Fill out the contact form and one of our board members will reach out to you!',
  eventsText:
    'Join events and meet with our members to learn more about what we do and our current opportunities to get involved.',
  mailingListText: 'Join our mailing list to stay up to date!',
  donateText:
    'Donate to our [enter fund name] fund. This fund is used to support the RI community with housing, grocery, and other needs.',
};

// The email and phone number are placeholders from the design
export const defaultSiteSettings: SiteSettings = {
  email: 'Exampleemail@gmail.com',
  location: 'Providence, RI 02912',
  phone: '491-XXX-XXXX',
  instagramUrl: 'https://www.instagram.com/hopeatbrown/',
  // The channel of HOPE's partner RIHAP, featured on Our Story. YouTube has no @hopeatbrown.
  youtubeUrl: 'https://www.youtube.com/@RIHomelessAdvocacyProject',
  // Invite link from the QR code in HOPE's Fall 2026 info session
  slackUrl: 'https://brown-hope.slack.com/join/shared_invite/zt-1fu7hp1v9-z_ccBuzTdbN2Eg3M9wpCJg',
};
