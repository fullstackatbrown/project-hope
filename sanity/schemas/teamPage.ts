import { defineArrayMember, defineField, defineType } from 'sanity';

import { photoField } from './fields';

const leader = defineArrayMember({
  name: 'leader',
  title: 'Leader',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Preferred name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'position',
      title: 'Position',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    photoField({ describe: false }),
    defineField({ name: 'bio', title: 'Short bio (optional)', type: 'text', rows: 4 }),
    defineField({
      name: 'email',
      title: 'Email (optional)',
      description: 'Anyone visiting the website can see this.',
      type: 'string',
      validation: (rule) => rule.email(),
    }),
  ],
  preview: { select: { title: 'name', subtitle: 'position', media: 'photo' } },
});

const team = defineArrayMember({
  name: 'team',
  title: 'Team',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Name',
      description: 'Without the word “Team”, which the team’s section adds.',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Short summary',
      description: 'Shown in the team’s house at the top of the page.',
      type: 'text',
      rows: 2,
      validation: (rule) => [
        rule.required(),
        rule.max(90).warning('Long summaries may not fit the house shape.'),
      ],
    }),
    defineField({
      name: 'description',
      title: 'Full description',
      description: 'Shown in the team’s section further down the page.',
      type: 'text',
      rows: 7,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'leads',
      title: 'Coordinators and leads',
      description: 'One name each, listed under the photo.',
      type: 'array',
      of: [defineArrayMember({ type: 'string', validation: (rule) => rule.required() })],
    }),
    photoField(),
    defineField({
      name: 'homeTopic',
      title: 'Home page topic (optional)',
      description:
        'Fill this in to list the team under Our Mission on the home page, using this name and the full description above. Leave it empty to keep the team off the home page.',
      type: 'string',
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'summary', media: 'photo' } },
});

function teamGroup(name: string, label: string) {
  return defineField({
    name,
    title: label,
    type: 'object',
    group: name,
    fields: [
      defineField({
        name: 'title',
        title: 'Heading',
        type: 'string',
        validation: (rule) => rule.required(),
      }),
      defineField({
        name: 'teams',
        title: 'Teams',
        description: 'Shown in this order in the houses and the sections below them. Drag to reorder.',
        type: 'array',
        of: [team],
      }),
    ],
  });
}

export const teamPage = defineType({
  name: 'teamPage',
  title: 'Meet Our Team page',
  type: 'document',
  groups: [
    { name: 'leadership', title: 'Leadership', default: true },
    { name: 'behindTheScenes', title: 'Teams: left column' },
    { name: 'inTheCommunity', title: 'Teams: right column' },
  ],
  fields: [
    defineField({
      name: 'leadershipSummary',
      title: 'Leadership introduction',
      description: 'Shown in the large house at the top of the page.',
      type: 'text',
      rows: 5,
      group: 'leadership',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'leaders',
      title: 'Leaders',
      description: 'Shown below the houses. Drag to reorder.',
      type: 'array',
      of: [leader],
      group: 'leadership',
    }),
    teamGroup('behindTheScenes', 'Left column (blue)'),
    teamGroup('inTheCommunity', 'Right column (yellow)'),
  ],
  preview: { prepare: () => ({ title: 'Meet Our Team page' }) },
});
