import type { StaticImageData } from 'next/image';

export type TeamEntry = {
  // Also the address of the team's section: /meet-our-team/leadership#<id>
  id: string;
  title: string;
  // Short text on the Meet Our Team card
  summary: string;
  // Longer text on the leadership page
  description: string;
  // Group photo, and the people in it from left to right
  photo?: StaticImageData;
  members?: readonly string[];
};

type TeamGroup = {
  id: 'behind-the-scenes' | 'in-the-community';
  title: string;
  teams: readonly TeamEntry[];
};

export type Leader = {
  name: string;
  position: string;
  bio: string;
  email: string;
  photo?: StaticImageData;
};

export const leadership = {
  title: 'Leadership',
  // Confirm the phrase “eight teams” with HOPE when finalizing this page.
  summary:
    'HOPE is powered by a team of student leaders who bring our mission into action, both within Brown and throughout the Providence community. Our eight teams work together to keep the organization running, build meaningful community relationships, and advance housing justice.',
};

// Placeholders from the design. Replace each entry with a real leader; to add a
// photo, import it from /public and set it as photo.
export const leaders: readonly Leader[] = Array.from({ length: 6 }, () => ({
  name: 'Firstname Lastname',
  position: 'Position',
  bio: 'Personal Description: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  email: 'Contact@gmail.com',
}));

// Move entries within these arrays to change their order on both team pages.
// All summaries, and every description except Advocacy's, are drafts for HOPE to review.
export const teamGroups: readonly TeamGroup[] = [
  {
    id: 'behind-the-scenes',
    title: 'Teams Behind the Scenes',
    teams: [
      {
        id: 'finance',
        title: 'Finance',
        summary: 'Helps manage funding for HOPE’s work.',
        description:
          'Finance helps HOPE plan how to use its funds and supports the teams that need them for their work.',
      },
      {
        id: 'supplies',
        title: 'Supplies',
        summary: 'Coordinates supplies for HOPE’s programs.',
        description:
          'Supplies helps teams identify the materials they need and organizes supplies for their work in the community.',
      },
      {
        id: 'communication',
        title: 'Communication',
        summary: 'Shares updates about HOPE’s work.',
        description:
          'Communication helps share what HOPE’s teams are working on and how students can get involved.',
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
        summary: 'Builds relationships in the Providence community.',
        description:
          'Outreach supports HOPE’s direct work in Providence and helps students build relationships with people in the community.',
      },
      {
        id: 'city-meal-sites',
        title: 'City Meal Sites',
        summary: 'Supports community meal sites in Providence.',
        description:
          'City Meal Sites connects student volunteers with community meal sites and supports the work of serving meals in Providence.',
      },
      {
        id: 'vdg',
        title: 'VDG',
        summary: 'Team description pending HOPE’s approval.',
        description:
          'Details about VDG’s work and how students can get involved are pending HOPE’s approval.',
      },
      {
        id: 'advocacy',
        title: 'Advocacy',
        summary: 'Works on housing justice issues in Rhode Island.',
        description:
          'HOPE Advocacy is dedicated to addressing the structural origins of homelessness and housing justice through community organizing, legislative advocacy, direct action, and research and education. Our work centers around the belief that housing is a human right and that everyone deserves safe, stable, affordable, and high quality housing. We work to protect our neighbors, make tangible improvements in the systems and structures that provide housing and support, strengthen community and tenant power, practice harm reduction, end state discrimination and violence, and join forces to dismantle all systems of oppression.',
      },
    ],
  },
];

export const teams = teamGroups.flatMap((group) =>
  group.teams.map((team) => ({ ...team, groupId: group.id })),
);
