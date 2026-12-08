import { defineCliConfig } from 'sanity/cli';

import { dataset, projectId } from './sanity/env';

// Lets `npx sanity` commands use the project set in .env.local
export default defineCliConfig({ api: { projectId, dataset } });
