import { defineArrayMember, defineField, defineType } from 'sanity';

import { getYouTubeId } from '../youtube';
import { linkField, photoField } from './fields';

// Paragraphs with bold text and nothing else, which is all the page's design allows for
function richTextField(name: string, title: string, description: string, group: string) {
  return defineField({
    name,
    title,
    description,
    group,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'block',
        styles: [{ title: 'Normal', value: 'normal' }],
        lists: [],
        marks: { decorators: [{ title: 'Bold', value: 'strong' }], annotations: [] },
      }),
    ],
    validation: (rule) => rule.required(),
  });
}

const dateText = defineField({
  name: 'date',
  title: 'Date',
  description: 'Written as it should appear, such as “February 2025”.',
  type: 'string',
});

export const storyPage = defineType({
  name: 'storyPage',
  title: 'Our Story page',
  type: 'document',
  groups: [
    { name: 'story', title: 'HOPE in Action', default: true },
    { name: 'principles', title: 'Our Principles' },
    { name: 'stats', title: 'Housing in Rhode Island' },
    { name: 'herald', title: 'Brown Daily Herald' },
    { name: 'videos', title: 'Videos' },
  ],
  fields: [
    richTextField('action', 'HOPE in Action', 'Select words to make them bold.', 'story'),
    photoField({ name: 'actionPhoto1', title: 'First photo', group: 'story' }),
    photoField({ name: 'actionPhoto2', title: 'Second photo', group: 'story' }),

    richTextField(
      'principles',
      'Our Principles',
      'Each paragraph becomes a bullet point. Press Enter to start a new one.',
      'principles',
    ),
    photoField({ name: 'principlesPhoto', title: 'Photo', group: 'principles' }),
    defineField({
      name: 'principlesCaption',
      title: 'Photo caption',
      type: 'text',
      rows: 3,
      group: 'principles',
    }),

    defineField({
      name: 'statsIntro',
      title: 'Introduction',
      type: 'text',
      rows: 2,
      group: 'stats',
    }),
    defineField({
      name: 'stats',
      title: 'Statistics',
      type: 'array',
      group: 'stats',
      of: [
        defineArrayMember({
          name: 'stat',
          title: 'Statistic',
          type: 'object',
          fields: [
            defineField({
              name: 'figure',
              title: 'Number',
              description: 'Such as “1 in 3” or “394%”.',
              type: 'string',
              validation: (rule) => rule.required().max(20),
            }),
            defineField({
              name: 'text',
              title: 'What it means',
              type: 'text',
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: 'figure', subtitle: 'text' } },
        }),
      ],
    }),

    defineField({
      name: 'heraldIntro',
      title: 'Introduction',
      type: 'text',
      rows: 3,
      group: 'herald',
    }),
    defineField({
      name: 'articles',
      title: 'Articles',
      description: 'Shown in this order, so put the newest first. Drag to reorder.',
      type: 'array',
      group: 'herald',
      of: [
        defineArrayMember({
          name: 'article',
          title: 'Article',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Headline',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            dateText,
            defineField({ name: 'overview', title: 'Overview', type: 'text', rows: 3 }),
            linkField('url', 'Link to the article'),
          ],
          preview: { select: { title: 'title', subtitle: 'date' } },
        }),
      ],
    }),
    photoField({ name: 'heraldPhoto1', title: 'First photo', group: 'herald' }),
    photoField({ name: 'heraldPhoto2', title: 'Second photo', group: 'herald' }),

    defineField({
      name: 'videoIntro',
      title: 'Introduction',
      type: 'text',
      rows: 3,
      group: 'videos',
    }),
    defineField({
      name: 'videos',
      title: 'Videos',
      description: 'The arrows on the page move through this list. Drag to reorder.',
      type: 'array',
      group: 'videos',
      of: [
        defineArrayMember({
          name: 'video',
          title: 'Video',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'youtubeUrl',
              title: 'YouTube link',
              type: 'url',
              validation: (rule) => [
                rule.required(),
                rule.custom((link) =>
                  !link || getYouTubeId(link) ? true : 'This doesn’t look like a link to a YouTube video',
                ),
              ],
            }),
            dateText,
            defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
          ],
          preview: { select: { title: 'title', subtitle: 'date' } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Our Story page' }) },
});
