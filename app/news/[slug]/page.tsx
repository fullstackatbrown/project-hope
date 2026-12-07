import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import Article from '@/components/Article';
import { news } from '../news-content';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return news.map(({ slug }) => ({ slug }));
}

async function getItem(params: Props['params']) {
  const { slug } = await params;
  return news.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await getItem(params);
  return { title: `${item.title} | HOPE at Brown`, description: item.summary };
}

export default async function NewsPage({ params }: Props) {
  const item = await getItem(params);
  return <Article category="News & Updates" title={item.title} date={item.date} body={item.body} />;
}
