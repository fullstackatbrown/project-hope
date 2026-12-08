import type { StaticImageData } from 'next/image';

import jessePhoto from '../../public/leader-jesse-mathis.jpg'
import remiPhoto from '../../public/leader-remi-takahashi.jpg'
import advocacyPhoto from '../../public/team-advocacy.jpg'
import cityMealSitesPhoto from '../../public/team-city-meal-sites.jpg'
import communicationsPhoto from '../../public/team-communications.jpg'
import financePhoto from '../../public/team-finance.jpg'
import outreachPhoto from '../../public/team-outreach.jpg'
import suppliesPhoto from '../../public/team-supplies.jpg'
import vdgPhoto from '../../public/team-vdg.jpg'

export type TeamEntry = {
  // Also the address of the team's section: /meet-our-team/leadership#<id>
  id: string;
  title: string;
  // Short text on the Meet Our Team card
  summary: string;
  // Longer text on the leadership page
  description: string;
  photo?: StaticImageData;
  // Describes the photo for people who can't see it
  photoAlt?: string;
  // The team's coordinators and leads, listed under the photo
  leads: readonly string[];
  // Lists the team under Our Mission on the home page, using this name
  homeTopic?: string;
};

export type TeamGroup = {
  id: 'behind-the-scenes' | 'in-the-community';
  title: string;
  teams: readonly TeamEntry[];
};

export type Leader = {
  name: string;
  position: string;
  bio?: string;
  email?: string;
  photo?: StaticImageData;
};

export type TeamContent = {
  leadershipSummary: string;
  leaders: readonly Leader[];
  teamGroups: readonly TeamGroup[];
};

// Starting content, copied into Sanity by `npm run cms:seed`. Once the CMS is live,
// edit it at /studio instead.
const leadershipSummary =
  'HOPE is powered by a team of student leaders who bring our mission into action, both within Brown and throughout the Providence community. Our seven teams work together to keep the organization running, build meaningful community relationships, and advance housing justice.';

// Leadership coordinators from HOPE's Fall 2026 leadership chart. To add a photo,
// import it from /public and set it as photo. Bios are still needed from HOPE.
const leaders: readonly Leader[] = [
  { name: 'Dayoung Yu', position: 'Leadership Coordinator, Outreach' },
  { name: 'Kavita Doobay', position: 'Leadership Coordinator, Outreach' },
  { name: 'Tenzin Nelung', position: 'Leadership Coordinator, Finance', email: 'tenzin_nelung@brown.edu' },
  { name: 'Jesse Mathis', position: 'Leadership Coordinator, Advocacy', email: 'david_mathis@brown.edu', photo: jessePhoto },
  { name: 'Remi Takahashi', position: 'Leadership Coordinator, Advocacy', photo: remiPhoto },
  { name: 'Bennett Lacerte', position: 'Leadership Coordinator, VDG' },
];

// Move entries within these arrays to change their order on both team pages.
// Descriptions are adapted from HOPE's Fall 2026 info session and “Intro to HOPE”,
// except Communications, which is still a draft for HOPE to review.
const teamGroups: readonly TeamGroup[] = [
  {
    id: 'behind-the-scenes',
    title: 'Teams Behind the Scenes',
    teams: [
      {
        id: 'finance',
        title: 'Finance',
        summary: 'Manages HOPE’s budget and runs fundraising events.',
        description:
          'Finance is in charge of HOPE’s budget and spending, and coordinates our fundraising events. Past events include Trick or Table, bake sales, and bingo night. The team is open to everybody, with no experience needed.',
        photo: financePhoto,
        photoAlt: 'Two students running a housing justice bake sale on a campus green',
        leads: ['Imane Oallout', 'Prapti Biswas', 'Medha Krishna'],
      },
      {
        id: 'supplies',
        title: 'Supplies',
        summary: 'Makes sure outreach has everything it needs.',
        description:
          'Supplies makes sure outreach has everything it needs. Members pick up and put away large orders, organize the supply room, and update our inventory. Coordinators also place online orders, track requests, and communicate with outreach teams.',
        photo: suppliesPhoto,
        photoAlt: 'A student leaning over a stack of delivered boxes',
        leads: ['Ciara Leonard', 'Ivan Yu', 'Miko Lehnert'],
      },
      {
        id: 'communication',
        title: 'Communications',
        summary: 'Shares updates about HOPE’s work.',
        description:
          'Communications helps share what HOPE’s teams are working on and how students can get involved.',
        photo: communicationsPhoto,
        photoAlt: 'A person with a megaphone, seen from behind, at a rally with large painted cutouts of people',
        leads: ['Xinrui Huang'],
      },
    ],
  },
  {
    id: 'in-the-community',
    title: 'Teams in the Community',
    teams: [
      {
        id: 'outreach',
        title: 'Outreach',
        summary: 'Brings supplies and support to people experiencing homelessness.',
        description:
          'Outreach is our most direct service-oriented team. Students go out on weekly three-hour shifts in Downtown Providence, the South Side of Providence, Pawtucket, and Cranston Street to provide people experiencing homelessness with snacks, water, hygiene products, RIPTA passes, and more. Our outreach is rooted in mutual aid: we build relationships grounded in trust and continuity, connect people to available services, and affirm their autonomy and right to make choices.',
        photo: outreachPhoto,
        photoAlt: 'Three students packing bags in the HOPE supply room',
        leads: ['Angel Lopez', 'Novia Jiang'],
        homeTopic: 'Outreach',
      },
      {
        id: 'city-meal-sites',
        title: 'City Meal Sites',
        summary: 'Prepares and distributes food at meal sites in Providence.',
        description:
          'City Meal Sites volunteers prepare and distribute food at community meal sites, including Mathewson Street Church. The team partners with local restaurants and food insecurity organizations to address food insecurity in Providence, and builds trust with community members along the way.',
        photo: cityMealSitesPhoto,
        photoAlt: 'City Meal Sites flyer with a large bowl of soup',
        leads: ['Petros Engelhardt', 'Virginia He'],
      },
      {
        id: 'vdg',
        title: 'VDG',
        summary: 'Helps community members get IDs and other vital documents.',
        description:
          'Vital Documents Gathering (VDG) runs weekly clinics at Mathewson Street Church, where we help local community members apply for state IDs, RIPTA bus passes, and birth certificates. These documents are often required for affordable housing applications, access to shelters, other forms of state and federal assistance, and employment.',
        photo: vdgPhoto,
        photoAlt: 'The front of Mathewson Street Church in Providence',
        leads: ['Kenneth Kalu'],
        homeTopic: 'Vital Documents Gathering',
      },
      {
        id: 'advocacy',
        title: 'Advocacy',
        summary: 'Works on housing justice issues in Rhode Island.',
        description:
          'HOPE Advocacy is dedicated to addressing the structural origins of homelessness and housing justice through community organizing, legislative advocacy, direct action, and research and education. Our work centers around the belief that housing is a human right and that everyone deserves safe, stable, affordable, and high quality housing. We work to protect our neighbors, make tangible improvements in the systems and structures that provide housing and support, strengthen community and tenant power, practice harm reduction, end state discrimination and violence, and join forces to dismantle all systems of oppression.',
        photo: advocacyPhoto,
        photoAlt: 'Tents on a lawn at a protest, one with a sign reading “Housing is a human right”',
        leads: ['Raamina Chowdhury', 'Matthew Mackay', 'Ayla Kattler', 'Rachel Xu'],
        homeTopic: 'Advocacy',
      },
    ],
  },
];

export const defaultTeamContent: TeamContent = { leadershipSummary, leaders, teamGroups };
