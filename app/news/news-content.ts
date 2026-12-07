export type NewsItem = {
  // Used in the page address: /news/<slug>
  slug: string;
  title: string;
  date: string;
  // Short preview shown on the home page
  summary: string;
  // Each string is one paragraph of the full article
  body: readonly string[];
};

const placeholderText =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo...';

// Placeholders from the design. The home page shows the first three.
export const news: readonly NewsItem[] = ['news-1', 'news-2', 'news-3'].map((slug) => ({
  slug,
  title: 'News Title News Title News Title News Title',
  date: '00/00/0000',
  summary: placeholderText,
  body: [placeholderText],
}));
