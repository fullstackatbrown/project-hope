import { defineField, defineType } from 'sanity';

import { photoField } from './fields';

export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  description: 'The news cards come from News, and the calendar from HOPE’s Google Calendar.',
  type: 'document',
  fields: [
    defineField({
      name: 'heroTitle',
      title: 'Main heading',
      type: 'string',
      validation: (rule) => rule.required().max(30),
    }),
    defineField({
      name: 'heroText',
      title: 'Introduction',
      description: 'One or two sentences under the main heading. Up to 300 characters fit.',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required().max(300),
    }),
    photoField({ name: 'heroPhoto', title: 'Main photo' }),
    defineField({
      name: 'mission',
      title: 'Our Mission',
      description:
        'The teams in the Our Work section below this come from the Meet Our Team page. To add or remove one, open a team there and change its “Home page topic”.',
      type: 'text',
      rows: 6,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'supportText',
      title: 'Need Support?',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { prepare: () => ({ title: 'Home page' }) },
});
