import type { StaticImageData } from 'next/image';

import copWatchPhoto from '../../public/news-cop-watch.jpg'
import gingerbreadPhoto from '../../public/news-gingerbread-social.jpg'
import liveMusicPhoto from '../../public/news-mathewson-live-music.jpg'
import overdoseTrainingPhoto from '../../public/news-overdose-training.jpg'
import resourceGenerationPhoto from '../../public/news-resource-generation.jpg'
import trickOrTablePhoto from '../../public/news-trick-or-table.jpg'

export type NewsItem = {
  // Used in the page address: /news/<slug>
  slug: string;
  title: string;
  // A date such as '2026-03-14'
  date?: string;
  // Short preview shown on the home page
  summary: string;
  // Each string is one paragraph of the full article
  body: readonly string[];
  photo?: StaticImageData;
  photoAlt?: string;
};

// Starting content, copied into Sanity by `npm run cms:seed`. Once the CMS is live,
// edit it at /studio instead. Newest first.
// Adapted from the captions and flyers of posts on HOPE's Instagram, @hopeatbrown.
// The dates are when they were posted, and each comment is the post's address.
export const defaultNews: readonly NewsItem[] = [
  {
    // instagram.com/p/DgaZo_XxJuX (posted with BRYTE). No photo: the flyer shows children.
    slug: 'food-drive-with-bryte',
    title: 'Donate Your Extra Swipes: Food Drive with BRYTE',
    date: '2026-12-01',
    summary:
      'HOPE and BRYTE are collecting non-perishable food for refugee families and unhoused people in Providence affected by SNAP cuts. Drop off donations through December 15.',
    body: [
      'Have extra meal swipes? HOPE and BRYTE are collecting food to support refugee families and unhoused people in Providence affected by cuts to SNAP (food stamps).',
      'Any non-perishable donations are welcome. You can find the donation boxes at Jo’s and the Ivy Room through December 15.',
      'Questions? Contact brown.refugee.tutoring@gmail.com or hope@brown.edu.',
    ],
  },
  {
    // instagram.com/p/DgatQM9paGx
    slug: 'gingerbread-social',
    title: 'Gingerbread HOPE Social on December 8',
    date: '2026-12-01',
    summary:
      'Join us for our last social of the semester, with gingerbread house contests and hot cocoa, on Tuesday, December 8 at 9 PM in the Underground.',
    body: [
      'Join HOPE for our last social of the semester! We’ll be making gingerbread houses and drinking hot cocoa in the Underground on Tuesday, December 8, from 9 to 10:30 PM.',
      'Come for gingerbread house contests, great music, and community with fellow HOPEsters.',
    ],
    photo: gingerbreadPhoto,
    photoAlt: 'Flyer for the Gingerbread HOPE Social, with a gingerbread house and gingerbread person in the snow',
  },
  {
    // instagram.com/p/DfPqsgECwcC
    slug: 'trick-or-table-2026',
    title: 'Trick or Table, Our Annual Fundraising Competition',
    date: '2026-11-02',
    summary:
      'Our annual fundraiser, held this year from November 2 to 13, has teams within HOPE compete to log the most hours tabling for HOPE’s budget.',
    body: [
      'Trick or Table is our annual fundraising competition, held this year from Monday, November 2 to Friday, November 13. Teams within HOPE compete to log the most hours tabling to raise money for HOPE’s budget.',
      'This year’s prize: vouchers for free pizza from Flatbread Company.',
    ],
    photo: trickOrTablePhoto,
    photoAlt: 'Orange Trick or Table flyer decorated with pumpkins and branches',
  },
  {
    // instagram.com/p/DfLS1ZkCV0-
    slug: 'meeting-with-resource-generation',
    title: 'General Body Meeting with Resource Generation at Brown',
    date: '2026-10-31',
    summary:
      'Our November 8 general body meeting, planned with Resource Generation at Brown, focuses on transformative fundraising and how housing and economic justice intersect.',
    body: [
      'Our general body meeting on Sunday, November 8, from 5 to 6:30 PM in the Underground, is a collaboration with Resource Generation at Brown.',
      'Topics include resource redistribution, transformative fundraising, and the intersection between housing and economic justice, along with fundraising for a local mutual aid fund.',
    ],
    photo: resourceGenerationPhoto,
    photoAlt: 'Flyer for the HOPE and Resource Generation meeting, with people holding a banner beside three houses',
  },
  {
    // instagram.com/p/DfAMR0CiUGq
    slug: 'mathewson-street-live-music',
    title: 'Live Music Fundraiser at Mathewson Street Church',
    date: '2026-10-27',
    summary:
      'A free afternoon of live music and community on Saturday, November 14, at Mathewson Street United Methodist Church in Providence.',
    body: [
      'The Mathewson Street Church fundraiser is an afternoon of live music, community, and connection on Saturday, November 14, from 3 to 7 PM at 134 Mathewson Street, Providence.',
      'The lineup includes Back Porch, Planet Bog, The Mike Purcell Band, and other musical guests. Admission is free, and all are welcome.',
    ],
    photo: liveMusicPhoto,
    photoAlt: 'Mathewson Live Music flyer, with photos of musicians and the church’s front door',
  },
  {
    // instagram.com/p/DezMRRMRq7z
    slug: 'overdose-prevention-training',
    title: 'Overdose Prevention Training with BWell',
    date: '2026-10-22',
    summary:
      'A Narcan training from HOPE and BWell on October 22, covering how to recognize, treat, and prevent overdoses.',
    body: [
      'This overdose prevention training is a collaboration between HOPE and BWell, on Thursday, October 22, from 4 to 5 PM in the Health and Wellness Center’s multipurpose room.',
      'It covers how to recognize, treat, and prevent overdoses. These skills are closely tied to the work we do in Outreach, City Meal Sites, Vital Documents Gathering, and Advocacy.',
    ],
    photo: overdoseTrainingPhoto,
    photoAlt: 'Narcan training flyer, with illustrations of people comforting each other',
  },
  {
    // instagram.com/p/Ddy6kpHEWNi
    slug: 'cop-watch-training',
    title: 'Cop Watch Training with RIHAP',
    date: '2026-09-27',
    summary:
      'A September 30 training with RIHAP on how to legally monitor police and help prevent harassment of people experiencing homelessness.',
    body: [
      'This on-campus training is led by the Rhode Island Homeless Advocacy Project (RIHAP), on Wednesday, September 30, from 7 to 8 PM in Faunce 229.',
      'It covers how to monitor police presence in a way that is legal, prevents harassment and violence against people experiencing homelessness, and holds law enforcement accountable.',
    ],
    photo: copWatchPhoto,
    photoAlt: 'Cop Watch flyer with a large megaphone',
  },
];
