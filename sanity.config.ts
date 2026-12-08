'use client';

import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import { dataset, projectId } from './sanity/env';
import { schemaTypes, singletonTypes } from './sanity/schemas';
import { structure } from './sanity/structure';

// The admin site, served at /studio by app/studio/[[...tool]]/page.tsx
export default defineConfig({
  title: 'HOPE at Brown',
  basePath: '/studio',
  projectId,
  dataset,
  plugins: [structureTool({ title: 'Content', structure })],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    // One-off pages can't be deleted, duplicated or unpublished
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) =>
            ['publish', 'discardChanges', 'restore'].includes(action ?? ''),
          )
        : actions,
  },
  // Keep the editor simple: edit, then publish
  releases: { enabled: false },
  scheduledDrafts: { enabled: false },
  scheduledPublishing: { enabled: false },
  tasks: { enabled: false },
});
