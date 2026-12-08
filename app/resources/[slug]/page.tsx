import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import Article from '@/components/Article';
import { formatDate } from '@/app/format-date';
import { getResources } from '@/sanity/content';

type Props = { params: Promise<{ slug: string }> };

// Resources that link to another website don't get a page here
async function getHostedResources() {
  return (await getResources()).filter(({ url }) => !url);
}

// Resources published after the site was built get their page on the first visit
export async function generateStaticParams() {
  return (await getHostedResources()).map(({ slug }) => ({ slug }));
}

async function getResource(params: Props['params']) {
  const [{ slug }, hostedResources] = await Promise.all([params, getHostedResources()]);
  return hostedResources.find((resource) => resource.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resource = await getResource(params);
  return { title: `${resource.title} | HOPE at Brown`, description: resource.description[0] };
}

export default async function ResourcePage({ params }: Props) {
  const resource = await getResource(params);
  return (
    <Article
      category={resource.audience ?? resource.category}
      title={resource.title}
      date={resource.releaseDate && formatDate(resource.releaseDate)}
      body={resource.description}
    />
  );
}
