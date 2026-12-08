import type { StaticImageData } from 'next/image';

import { richText, type RichText } from '@/sanity/rich-text';
import bakeSaleImage from '../../public/story-bake-sale.png'
import foxPointImage from '../../public/story-fox-point.png'
import gatheringImage from '../../public/story-gathering.jpg'
import marchImage from '../../public/story-march.png'
import rallyImage from '../../public/story-rally.png'

export type StoryPhoto = {
  image: StaticImageData;
  // Describes the photo for people who can't see it
  alt: string;
};

export type HeraldArticle = {
  title: string;
  date: string;
  overview: string;
  // Until this is filled in, “Link to the Article” shows but can't be clicked
  url?: string;
};

export type StoryVideo = {
  title: string;
  date: string;
  description: string;
  // The part of a YouTube address after “v=”. Until it's filled in, a gray box shows.
  youtubeId?: string;
};

export type HousingStat = {
  figure: string;
  text: string;
};

export type StoryContent = {
  action: RichText;
  actionPhoto1?: StoryPhoto;
  actionPhoto2?: StoryPhoto;
  // Each paragraph is one bullet point
  principles: RichText;
  principlesPhoto?: StoryPhoto;
  principlesCaption?: string;
  statsIntro?: string;
  stats: readonly HousingStat[];
  heraldIntro?: string;
  articles: readonly HeraldArticle[];
  heraldPhoto1?: StoryPhoto;
  heraldPhoto2?: StoryPhoto;
  videoIntro?: string;
  videos: readonly StoryVideo[];
};

// Everything below is starting content, copied into Sanity by `npm run cms:seed`.
// Once the CMS is live, edit it at /studio instead.

// From HOPE's website notes, checked against the 2024 and 2026 Point-in-Time counts,
// HousingWorks RI's 2026 Fact Book and URI's 2026 report on doubled-up homelessness
const stats: readonly HousingStat[] = [
  {
    figure: '1 in 3',
    text: 'Rhode Island households are cost-burdened, which means they spend more than 30% of their income on housing.',
  },
  {
    figure: '416',
    text: 'people were living outside in Rhode Island during the January 2026 count, with 1,820 more living in shelters across the state.',
  },
  {
    figure: '394%',
    text: 'increase in unsheltered homelessness in Rhode Island between 2020 and 2024.',
  },
  {
    figure: 'Nearly 6,000',
    text: 'people on average experienced doubled-up homelessness from 2020 to 2024, temporarily sharing someone else’s home because of economic hardship, a loss of housing, or a similar crisis.',
  },
];

// The intro and overviews are drafts for HOPE to review
const heraldIntro =
  'The Brown Daily Herald is Brown’s student newspaper. These articles follow HOPE’s outreach and advocacy over the years, including an op-ed by our members.';

// Newest first
const articles: readonly HeraldArticle[] = [
  {
    title: 'As homelessness in RI rises, HOPE continues community outreach, efforts to support rent stabilization',
    date: 'February 2025',
    overview: 'A look at HOPE’s weekly outreach and its plans to support local campaigns for rent stabilization in Providence.',
    url: 'https://www.browndailyherald.com/article/735d8b3e-a56e-4c1a-8f13-a6468a2cfda5',
  },
  {
    title: 'Kwon ’25, Kattler ’27, Takahashi ’28: Police raids on homeless encampments are cruel and inhumane',
    date: 'February 2025',
    overview: 'An op-ed calling on readers to speak out against police raids on homeless encampments in Rhode Island.',
    url: 'https://www.browndailyherald.com/article/77ae5f95-4c6f-4ac5-8392-2d1b5efe8b57',
  },
  {
    title: '‘Small moments of hope’: Student organization tackles housing insecurity through outreach, advocacy',
    date: 'October 2023',
    overview: 'A profile of HOPE, from direct outreach to advocacy alongside local housing justice organizations.',
    url: 'https://www.browndailyherald.com/article/3a135bab-b758-4041-acb3-4257b7e12a85',
  },
  {
    title: 'HOPE membership, influence grows in Rhode Island',
    date: 'November 2017',
    overview: 'How HOPE’s growing membership was contributing to housing advocacy across the state.',
    url: 'https://www.browndailyherald.com/article/95fcf190-2f74-46a3-b07f-7c611a6d5115',
  },
  {
    title: 'HOPE canvasses for affordable housing bond',
    date: 'November 2016',
    overview: 'HOPE members canvass to educate voters about homelessness and a statewide affordable housing bond.',
    url: 'https://www.browndailyherald.com/article/fa626ec2-543b-4352-aa22-cf934d4024cc',
  },
];

const videoIntro =
  'In these videos from our partner RIHAP, people with lived experience of homelessness in Rhode Island share their stories.';

// From youtube.com/@RIHomelessAdvocacyProject. The arrows move through this list.
const videos: readonly StoryVideo[] = [
  {
    title: 'Jessica shares her story with homelessness',
    date: 'October 2025',
    description: 'Jessica shares her struggles with homelessness and the ways that people can help.',
    youtubeId: 'n7Q9WRviwL0',
  },
  {
    title: 'Austin shares his story of homelessness with the city of Providence',
    date: 'December 2024',
    description: 'Austin shares his story on topics such as homelessness, Asperger’s, encampments, etc.',
    youtubeId: '3qLs6galOuU',
  },
  {
    title: 'Dennis shares his story of eviction, homelessness, and a message for Rhode Island',
    date: 'December 2024',
    description:
      'Dennis shares his story: how he got evicted, his experience with homelessness, his current joys in life, and messages he wants to share with RI and its politicians.',
    youtubeId: 'JWPdSPIwRpQ',
  },
];

export const defaultStory: StoryContent = {
  action: richText(
    '**Housing Opportunities for People Everywhere** is a student group fighting for **housing justice** through **direct service, education, and advocacy.** By **housing justice,** we mean upholding housing as a **human right** for all people, centering those who have been structurally denied this right.',
    '**HOPE** was started in 2004, and became an official student group in 2007 after student activists worked with RIHAP (Rhode Island Homeless Advocacy Project) to protest a shelter closing by staging a 10-day occupation.',
    'HOPE has historically acted as the largest outreach force in Rhode Island, assisting and supporting various housing-focused advocacy campaigns like no fare, SOI, and HBOR.',
  ),
  actionPhoto1: {
    image: rallyImage,
    alt: 'A crowd at a rally, with a sign reading “Immigrants are welcome here”',
  },
  actionPhoto2: {
    image: bakeSaleImage,
    alt: 'Two students running a housing justice bake sale on a campus green',
  },
  principles: richText(
    '**Housing is a human right**',
    'Housing Justice is racial justice, and we can use housing as a lens to address greater injustices in all their forms',
    'We recognize people with lived experience of housing insecurity and homelessness as experts. We stand accountable to them in our work.',
    'As Brown students, we are working towards understanding how Brown has affected the greater Providence area and believe it is integral to our work to hold the university accountable.',
  ),
  principlesPhoto: {
    image: foxPointImage,
    alt: 'Historic aerial view of a waterfront neighborhood in Providence',
  },
  principlesCaption:
    'Since 1976, the average price for a single family home on Fox Point rose from $18,000 to $174,000, while the average cost of a multi-family home jumped from $19,000 to $162,000',
  statsIntro: 'We have more people in need of housing than affordable housing units in the state.',
  stats,
  heraldIntro,
  articles,
  heraldPhoto1: { image: marchImage, alt: 'Students marching behind a large painted protest banner' },
  heraldPhoto2: { image: gatheringImage, alt: 'HOPE members sharing food around a picnic table' },
  videoIntro,
  videos,
};
