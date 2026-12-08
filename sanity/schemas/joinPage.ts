import { defineField, defineType } from 'sanity';

import { linkField } from './fields';

function textField(name: string, title: string) {
  return defineField({ name, title, type: 'text', rows: 3, validation: (rule) => rule.required() });
}

export const joinPage = defineType({
  name: 'joinPage',
  title: 'Join Us page',
  description: 'While a link is empty, its button shows on the page but can’t be clicked.',
  type: 'document',
  fields: [
    textField('formText', 'Contact form text'),
    defineField({
      name: 'formUrl',
      title: 'Contact form link',
      description: 'For a Google Form, open the form and copy the full address ending in /viewform.',
      type: 'url',
      validation: (rule) => [
        rule.uri({ scheme: ['https'] }),
        rule.custom((link) =>
          link?.includes('forms.gle')
            ? 'Short links can’t be shown on the page. Open it and copy the full address ending in /viewform.'
            : true,
        ),
      ],
    }),
    textField('eventsText', 'Events text'),
    textField('mailingListText', 'Mailing list text'),
    textField('donateText', 'Donation text'),
    linkField('fundInfoUrl', 'Link to learn more about the fund'),
    linkField('donateUrl', 'Donation link'),
  ],
  preview: { prepare: () => ({ title: 'Join Us page' }) },
});
