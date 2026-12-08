import { homePage } from './homePage';
import { joinPage } from './joinPage';
import { news } from './news';
import { resourcesPage } from './resourcesPage';
import { siteSettings } from './siteSettings';
import { storyPage } from './storyPage';
import { teamPage } from './teamPage';

// Pages that exist exactly once. Each is stored under an ID equal to its type name.
const singletons = [homePage, teamPage, storyPage, resourcesPage, joinPage, siteSettings];
export const singletonTypes = new Set(singletons.map(({ name }) => name as string));

export const schemaTypes = [...singletons, news];
