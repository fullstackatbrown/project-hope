type TeamMember = {
  name: string;
  role: string;
  bio?: string;
};

export type TeamEntry = {
  id: string;
  title: string;
  summary: string;
  summaryDraft?: boolean;
  details?: {
    paragraphs?: readonly string[];
    people?: readonly TeamMember[];
    draft?: boolean;
  };
};

type TeamGroup = {
  id: string;
  title: string;
  teams: readonly TeamEntry[];
};

// Find an entry by its title, such as Finance. Edit summary for the card and
// details.paragraphs for the popup. Each string in that array is one paragraph.
// For an approved roster, add details.people with entries like
// { name: 'Preferred name', role: 'Approved role', bio: 'Optional short bio' }.
// Names appear in array order. Omit bio if one is unavailable.
// Remove summaryDraft and details.draft as their respective copy is approved.
// Removing details also hides the entry's plus button. Keep existing IDs stable.
export const leadership: TeamEntry = {
  id: 'leadership',
  title: 'Leadership',
  // Confirm the phrase “eight teams” with HOPE when finalizing this page.
  summary:
    'HOPE is powered by a team of student leaders who bring our mission into action, both within Brown and throughout the Providence community. Our eight teams work together to keep the organization running, build meaningful community relationships, and advance housing justice.',
  details: {
    draft: true,
    paragraphs: [
      'HOPE’s student leaders connect the teams that keep the organization running with those working in the Providence community.',
    ],
  },
};

// Move team entries within these arrays to change their order on the page.
export const teamGroups: readonly TeamGroup[] = [
  {
    id: 'behind-the-scenes',
    title: 'Teams Behind the Scenes',
    teams: [
      {
        id: 'finance',
        title: 'Finance',
        summary: 'Helps manage funding for HOPE’s work.',
        summaryDraft: true,
        details: {
          draft: true,
          paragraphs: [
            'Finance helps HOPE plan how to use its funds and supports the teams that need them for their work.',
          ],
        },
      },
      {
        id: 'supplies',
        title: 'Supplies',
        summary: 'Coordinates supplies for HOPE’s programs.',
        summaryDraft: true,
        details: {
          draft: true,
          paragraphs: [
            'Supplies helps teams identify the materials they need and organizes supplies for their work in the community.',
          ],
        },
      },
      {
        id: 'communication',
        title: 'Communication',
        summary: 'Shares updates about HOPE’s work.',
        summaryDraft: true,
        details: {
          draft: true,
          paragraphs: [
            'Communication helps share what HOPE’s teams are working on and how students can get involved.',
          ],
        },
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
        summaryDraft: true,
        details: {
          draft: true,
          paragraphs: [
            'Outreach supports HOPE’s direct work in Providence and helps students build relationships with people in the community.',
          ],
        },
      },
      {
        id: 'city-meal-sites',
        title: 'City Meal Sites',
        summary: 'Supports community meal sites in Providence.',
        summaryDraft: true,
        details: {
          draft: true,
          paragraphs: [
            'City Meal Sites connects student volunteers with community meal sites and supports the work of serving meals in Providence.',
          ],
        },
      },
      {
        id: 'vdg',
        title: 'VDG',
        summary: 'Team description pending HOPE’s approval.',
        summaryDraft: true,
        details: {
          draft: true,
          paragraphs: [
            'Details about VDG’s work and how students can get involved are pending HOPE’s approval.',
          ],
        },
      },
      {
        id: 'advocacy',
        title: 'Advocacy',
        summary: 'Works on housing justice issues in Rhode Island.',
        summaryDraft: true,
        details: {
          draft: true,
          paragraphs: [
            'Advocacy focuses on the structural issues behind housing insecurity and helps students take part in local housing justice work.',
          ],
        },
      },
    ],
  },
];
