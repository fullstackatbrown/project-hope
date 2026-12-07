export const resourceCategories = [
  'Partner Organizations',
  'Legal Resources',
  'Resources for Unhoused People',
  'Policy Guide',
] as const;

export type Resource = {
  slug: string;
  category: (typeof resourceCategories)[number];
  // Shown on the card instead of the category
  audience?: string;
  title: string;
  // Use a real date such as '2026-03-14' so that sorting works. “Release Date” is
  // the design's placeholder, and resources without a real date sort last.
  releaseDate?: string;
  // Each string is one paragraph
  description: readonly string[];
  // Where the title links. Without one, the resource gets its own page: /resources/<slug>
  url?: string;
};

const OUTREACH_AUDIENCE = 'Resources for Outreach Workers/Unhoused People';

export const resources: readonly Resource[] = [
  {
    slug: 'street-sheet-english',
    category: 'Resources for Unhoused People',
    audience: OUTREACH_AUDIENCE,
    title: 'Street Sheet (English)',
    releaseDate: 'Release Date',
    description: [
      'This sheet contains emergency hotlines, contact & access information of services and shelters and meal sites, legal resources. Updated as of 2026.',
    ],
    url: 'https://acrobat.adobe.com/id/urn:aaid:sc:VA6C2:7dcea0ea-6ab9-4aea-9ede-ed29abdb0b67?x_api_client_id=chrome_extension_viewer&x_api_client_location=share&locale=en-US&theme=light&page_theme=light&show_copied_toast=true',
  },
  {
    slug: 'street-sheet-spanish',
    category: 'Resources for Unhoused People',
    audience: OUTREACH_AUDIENCE,
    title: 'Guía de recursos comunitarios (en español)',
    releaseDate: 'Release Date',
    description: [
      'Esta hoja contiene líneas telefónicas de emergencia, información de contacto y acceso a servicios, refugios y comedores comunitarios, así como recursos legales. Actualizada a 2025.',
    ],
    url: 'https://acrobat.adobe.com/id/urn:aaid:sc:VA6C2:99f5b7ed-dfa5-4a53-9ebf-333e5792e271?x_api_client_id=chrome_extension_viewer&x_api_client_location=share&locale=en-US&theme=light&page_theme=light',
  },
  {
    slug: 'emergency-winter-shelter',
    category: 'Resources for Unhoused People',
    audience: OUTREACH_AUDIENCE,
    title: 'Finding Emergency Winter Shelter',
    description: [
      'This website updates Rhode Island emergency shelter availabilities in real time, so users can refer to it to find shelter.',
      'The Rhode Island Coordinated Entry System (CES) is a partnership between all of the homeless shelters in Rhode Island.',
      'Calling the CES hotline will connect you with a staff member works match people in need with a nearby open shelter bed.',
    ],
    url: 'https://www.rishelter.org/',
  },
  {
    slug: 'reclaim-rhode-island',
    category: 'Partner Organizations',
    title: 'Reclaim Rhode Island',
    releaseDate: 'Release Date',
    description: [
      'Reclaim RI is a member-led housing justice organization, fighting for stable and dignified homes for all. They fundamentally believe that organized working-class people can wield political power, and use this framework to organize tenants into a statewide union, as well as mobilize communities to fight for housing justice in the Statehouse and beyond.',
    ],
    url: 'https://www.reclaimri.org/',
  },
  {
    slug: 'direct-action-for-rights-and-equality',
    category: 'Partner Organizations',
    title: 'Direct Action for Rights and Equality',
    releaseDate: 'Release Date',
    description: [
      'DARE’s mission is to organize low-income families living in communities of color for social, economic, and political justice, working to create solutions addressing the deep-rooted issues in our society. DARE sees the local struggles we face as connected to a global struggle of oppressed people, and that our solidarity and strength come from unity.',
    ],
    url: 'https://daretowin.org/',
  },
  {
    slug: 'rhode-island-homelessness-advocacy-project',
    category: 'Partner Organizations',
    title: 'Rhode Island Homelessness Advocacy Project',
    releaseDate: 'Release Date',
    description: [
      'RIHAP organizes Rhode Islanders for compassionate housing and legal policy. As a organization of people experiencing homelessness and their allies self-organizing, RIHAP works to combat police brutality, create more options for fully-inclusive supportive housing, and advocates for systemic change to create a Rhode Island in which all are housed.',
    ],
    url: 'https://www.instagram.com/ri.homeless.advocacy.project/',
  },
  {
    slug: 'just-cause-eviction',
    category: 'Legal Resources',
    title: 'Just Cause Eviction (H-8109 | S-2294)',
    releaseDate: 'Release Date',
    description: [
      'Did not pass (as of 2026)',
      'Would have provided for just cause evictions for residential landlord tenancies. A “just cause” eviction law means a landlord must have a specific, legally approved reason to evict a tenant or refuse to renew a lease.',
    ],
    url: 'https://webserver.rilegislature.gov/BillText/BillText26/SenateText26/S2294.pdf',
  },
  {
    slug: 'safe-units',
    category: 'Legal Resources',
    title: 'Safe Units (H-8001-A | S-3301)',
    releaseDate: 'Release Date',
    description: [
      'Did pass (as of 2026)',
      'Enables cities and towns to allow Supportive And Functional Emergency (‘SAFE’) Units, such as pallet shelters, on a temporary basis during a declaration of an emergency. This legislation enables cities and towns to respond quickly in the event of severe weather and/or natural or human-made disasters.',
    ],
    // Check with HOPE: the design links this to H-7803, the rental subsidy bill below
    url: 'https://webserver.rilegislature.gov/BillText/BillText26/HouseText26/H7803.pdf',
  },
  {
    slug: 'property-tax-rent-freeze',
    category: 'Legal Resources',
    title: 'Property Tax/ Rent Freeze Bill (S-2703)',
    releaseDate: 'Release Date',
    description: [
      'Did not pass (as of 2026)',
      'Prohibits cities or towns that implement a rent control ordinance from raising property taxes and such prohibition would last for as long as the rent control ordinance is in effect.',
    ],
    url: 'https://webserver.rilegislature.gov/BillText26/SenateText26/S2703.pdf',
  },
  {
    slug: 'state-funded-rental-subsidy',
    category: 'Legal Resources',
    title: 'State-funded rental subsidy (H-7803 | S-2681)',
    releaseDate: 'Release Date',
    description: [
      'Did not pass (as of 2026)',
      'With a $25 million initial investment, would have established a state-funded, project-based rental subsidy program for Rhode Islanders experiencing or at-risk of homelessness with extremely low incomes or a permanent disability.',
    ],
    url: 'https://webserver.rilegislature.gov/BillText/BillText26/HouseText26/H7803.pdf',
  },
  {
    slug: 'extended-notice-requirements',
    category: 'Legal Resources',
    title: 'Extended notice requirements (H-7765 | S-2579)',
    releaseDate: 'Release Date',
    description: [
      'Did not pass (as of 2026)',
      'Would have increased the notification time about rent increases and termination of tenancy for month-to-month tenants.',
    ],
    url: 'https://webserver.rilegislature.gov/BillText26/HouseText26/H7765.pdf',
  },
  {
    slug: 'resource-title',
    category: 'Resources for Unhoused People',
    title: 'Resource Title',
    releaseDate: 'Release Date',
    description: [
      'Brief description: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    ],
  },
];
