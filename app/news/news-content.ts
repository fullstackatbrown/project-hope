import type { StaticImageData } from 'next/image';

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

const placeholderText =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo...';

// Placeholders from the design, copied into Sanity by `npm run cms:seed`
export const defaultNews: readonly NewsItem[] = ['news-1', 'news-2', 'news-3'].map((slug) => ({
  slug,
  title: 'News Title News Title News Title News Title',
  summary: placeholderText,
  body: [placeholderText],
}));
