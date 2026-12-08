import type { Metadata } from 'next';
import { metadata as studioMetadata } from 'next-sanity/studio';

import { projectId } from '@/sanity/env';
import Studio from './Studio';

export { viewport } from 'next-sanity/studio';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  ...studioMetadata,
  title: 'Edit website | HOPE at Brown',
};

export default function StudioPage() {
  if (!projectId) {
    return (
      <main className="mx-auto max-w-xl p-10">
        <h1 className="mb-3 text-3xl font-bold">The editor isn’t set up yet</h1>
        <p>
          Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and restart the site. The README has the
          full steps.
        </p>
      </main>
    );
  }

  return <Studio />;
}
