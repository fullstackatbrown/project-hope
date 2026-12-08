import { defineField, defineType } from 'sanity';

import { photoField, validateSlug } from './fields';

export const news = defineType({
  name: 'news',
  title: 'News',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => [
        rule.required(),
        rule.max(80).warning('Long titles leave less room on the home page card.'),
      ],
    }),
    defineField({
      name: 'slug',
      title: 'Page address',
      description: 'The end of the article’s link: /news/… Press Generate, and avoid changing it once published.',
      type: 'slug',
      options: { source: 'title', maxLength: 80 },
      validation: (rule) => [rule.required(), validateSlug(rule)],
    }),
    defineField({
      name: 'date',
      title: 'Date',
      description: 'The home page shows the three newest articles.',
      type: 'date',
      options: { dateFormat: 'MMMM D, YYYY' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      description: 'A short preview for the home page card.',
      type: 'text',
      rows: 4,
      validation: (rule) => [
        rule.required(),
        rule.max(260).warning('Long summaries make the home page cards very tall.'),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Full article',
      description: 'Leave a blank line between paragraphs.',
      type: 'text',
      rows: 14,
      validation: (rule) => rule.required(),
    }),
    photoField(),
  ],
  orderings: [
    { title: 'Newest first', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] },
  ],
  preview: { select: { title: 'title', subtitle: 'date', media: 'photo' } },
});
