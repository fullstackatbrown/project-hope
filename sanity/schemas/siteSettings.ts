import { defineField, defineType } from 'sanity';

import { linkField } from './fields';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Contact & social links',
  description: 'Shown in the footer and on the Join Us page. Anything left empty is hidden.',
  type: 'document',
  fields: [
    defineField({
      name: 'email',
      title: 'Email address',
      type: 'string',
      validation: (rule) => rule.email(),
    }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'phone', title: 'Phone number', type: 'string' }),
    linkField('instagramUrl', 'Instagram link'),
    linkField('youtubeUrl', 'YouTube channel link'),
    linkField('slackUrl', 'Slack invite link'),
  ],
  preview: { prepare: () => ({ title: 'Contact & social links' }) },
});
