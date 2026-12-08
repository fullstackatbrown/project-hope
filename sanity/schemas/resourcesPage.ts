import { defineArrayMember, defineField, defineType } from 'sanity';

import { resourceCategories } from '../../app/resources/resources-content';
import { linkField, validateSlug } from './fields';

type ResourceValue = { _key: string; title?: string; url?: string; slug?: { current?: string } };

const resource = defineArrayMember({
  name: 'resource',
  title: 'Resource',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      description: 'Sets the card’s color and which filter it appears under.',
      type: 'string',
      options: {
        list: resourceCategories.map((category) => ({ title: category, value: category })),
        layout: 'radio',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'audience',
      title: 'Label (optional)',
      description: 'Shown at the top of the card instead of the category.',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      description: 'Leave a blank line between paragraphs.',
      type: 'text',
      rows: 6,
      validation: (rule) => rule.required(),
    }),
    linkField(
      'url',
      'Link',
      'Where the card goes when clicked. Leave empty to give the resource its own page on this website, showing the description.',
    ),
    defineField({
      name: 'slug',
      title: 'Page address',
      description: 'The end of the resource’s link: /resources/… Press Generate.',
      type: 'slug',
      options: {
        source: (_document, { parent }) => (parent as ResourceValue).title ?? '',
        maxLength: 80,
        // Checked against the rest of the list below
        isUnique: () => true,
      },
      hidden: ({ parent }) => Boolean(parent?.url),
      validation: (rule) => [
        validateSlug(rule),
        rule.custom((slug, { parent }) =>
          slug?.current || (parent as ResourceValue | undefined)?.url
            ? true
            : 'Add a link above, or press Generate to give this resource its own page',
        ),
      ],
    }),
    defineField({
      name: 'releaseDate',
      title: 'Date (optional)',
      description: 'Used for sorting. For bills, the day the linked bill was introduced.',
      type: 'date',
      options: { dateFormat: 'MMMM D, YYYY' },
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'category' } },
});

export const resourcesPage = defineType({
  name: 'resourcesPage',
  title: 'Resources page',
  type: 'document',
  fields: [
    defineField({
      name: 'resources',
      title: 'Resources',
      description: 'Shown in this order until a visitor sorts them. Drag to reorder.',
      type: 'array',
      of: [resource],
      validation: (rule) =>
        rule.custom((value) => {
          const pages = ((value ?? []) as ResourceValue[]).filter(({ url, slug }) => !url && slug?.current);
          const duplicates = pages.filter(
            ({ slug }, index) => pages.findIndex((page) => page.slug?.current === slug?.current) !== index,
          );
          return duplicates.length === 0
            ? true
            : {
                message: 'Another resource already uses this page address',
                paths: duplicates.map(({ _key }) => [{ _key }, 'slug']),
              };
        }),
    }),
  ],
  preview: { prepare: () => ({ title: 'Resources page' }) },
});
