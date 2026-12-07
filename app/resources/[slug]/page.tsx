import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import Article from '@/components/Article';
import { resources } from '../resources-content';

type Props = { params: Promise<{ slug: string }> };

// Resources that link to another website don't get a page here
const hostedResources = resources.filter(({ url }) => !url);

export const dynamicParams = false;

export function generateStaticParams() {
  return hostedResources.map(({ slug }) => ({ slug }));
}

async function getResource(params: Props['params']) {
  const { slug } = await params;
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
      date={resource.releaseDate ?? ''}
      body={resource.description}
    />
  );
}
