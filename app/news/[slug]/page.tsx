import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import Article from '@/components/Article';
import { formatDate } from '@/app/format-date';
import { getNews } from '@/sanity/content';

type Props = { params: Promise<{ slug: string }> };

// Articles published after the site was built get their page on the first visit
export async function generateStaticParams() {
  const news = await getNews();
  return news.map(({ slug }) => ({ slug }));
}

async function getItem(params: Props['params']) {
  const [{ slug }, news] = await Promise.all([params, getNews()]);
  return news.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem(params);
  return { title: `${item.title} | HOPE at Brown`, description: item.summary };
}

export default async function NewsPage({ params }: Props) {
  const item = await getItem(params);
  return (
    <Article
      category="News & Updates"
      title={item.title}
      date={item.date && formatDate(item.date)}
      body={item.body}
      photo={item.photo}
      photoAlt={item.photoAlt}
    />
  );
}
