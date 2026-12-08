import { defineField, type SlugRule } from 'sanity';

// Building blocks shared by the page schemas

type PhotoOptions = {
  name?: string;
  title?: string;
  description?: string;
  group?: string;
  // Decorative photos, such as portraits beside a name, don't need a description
  describe?: boolean;
};

export function photoField({ name = 'photo', title = 'Photo', describe = true, ...options }: PhotoOptions = {}) {
  return defineField({
    name,
    title,
    ...options,
    type: 'image',
    options: { accept: 'image/jpeg,image/png,image/webp' },
    fields: describe ? [altField] : [],
  });
}

export const altField = defineField({
  name: 'alt',
  title: 'What the photo shows',
  description: 'Read aloud to people who can’t see the photo.',
  type: 'string',
  validation: (rule) =>
    rule.custom((alt, { parent }) =>
      (parent as { asset?: unknown } | undefined)?.asset && !alt ? 'Describe the photo' : true,
    ),
});

export function linkField(name: string, title: string, description?: string, group?: string) {
  return defineField({
    name,
    title,
    description,
    group,
    type: 'url',
    validation: (rule) => rule.uri({ scheme: ['https', 'http'] }),
  });
}

export function validateSlug(rule: SlugRule) {
  return rule.custom((slug) =>
    !slug?.current || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug.current)
      ? true
      : 'Use only lowercase letters, numbers and dashes',
  );
}
