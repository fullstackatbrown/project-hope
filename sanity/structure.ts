import type { StructureResolver } from 'sanity/structure';

import { homePage } from './schemas/homePage';
import { joinPage } from './schemas/joinPage';
import { news } from './schemas/news';
import { resourcesPage } from './schemas/resourcesPage';
import { siteSettings } from './schemas/siteSettings';
import { storyPage } from './schemas/storyPage';
import { teamPage } from './schemas/teamPage';

// The Studio sidebar
export const structure: StructureResolver = (S) => {
  const singleton = ({ name, title }: { name: string; title?: string }) =>
    S.listItem()
      .id(name)
      .title(title ?? name)
      .child(S.document().schemaType(name).documentId(name).title(title ?? name));

  return S.list()
    .title('Website content')
    .items([
      S.documentTypeListItem(news.name)
        .title('News')
        .child(
          S.documentTypeList(news.name)
            .title('News')
            .defaultOrdering([{ field: 'date', direction: 'desc' }]),
        ),
      S.divider(),
      ...[homePage, teamPage, storyPage, resourcesPage, joinPage].map(singleton),
      S.divider(),
      singleton(siteSettings),
    ]);
};
