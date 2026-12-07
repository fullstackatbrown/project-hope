export type HeraldArticle = {
  title: string;
  date: string;
  overview: string;
  // Until this is filled in, “Link to the Article” shows but can't be clicked
  url: string;
};

export type StoryVideo = {
  title: string;
  date: string;
  description: string;
  // The part of a YouTube address after “v=”. Until it's filled in, a gray box shows.
  youtubeId: string;
};

const articlePlaceholder =
  'Brief overview of the article: Lorem ipsum dolor sit amet consectetur adipiscing elit. Ex fugiat placeat placeat possimus eiusmod cupidatat. Non expedita ex irure minus id.';

// Placeholders from the design, apart from the first two titles and links
export const heraldIntro =
  'Brief intro to what is brown daily herald, and what projects are those articles mainly about.';

export const heraldArticles: readonly HeraldArticle[] = [
  {
    title: 'HOPE canvasses for affordable housing bond',
    date: '00/00/0000',
    overview: articlePlaceholder,
    url: 'https://www.browndailyherald.com/article/fa626ec2-543b-4352-aa22-cf934d4024cc',
  },
  {
    title: 'HOPE membership, influence grows in Rhode Island',
    date: '00/00/0000',
    overview: articlePlaceholder,
    url: 'https://www.browndailyherald.com/article/95fcf190-2f74-46a3-b07f-7c611a6d5115',
  },
  ...Array.from({ length: 4 }, () => ({
    title: 'Article Title',
    date: '00/00/0000',
    overview: `${articlePlaceholder} Voluptatum provident odio commodo facere nam odio.`,
    url: '',
  })),
];

// Placeholders from the design. The arrows move through this list.
export const videoIntro = 'Brief intro to the project, the process, and the result, etc.';

export const videos: readonly StoryVideo[] = ['Video Title', 'Video Title 2', 'Video Title 3'].map((title) => ({
  title,
  date: '00/00/0000',
  description:
    'Video Description: Lorem ipsum dolor sit amet consectetur adipiscing elit. Ex fugiat placeat placeat possimus eiusmod cupidatat. Non expedita ex irure minus id. Voluptatum provident odio commodo facere nam odio. Dolorem est voluptas occaecat quos aliquip similique sint id est distinctio. Voluptate laboris et assumenda fugiat voluptas ducimus.',
  youtubeId: '',
}));
