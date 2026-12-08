// Copies the site's starting content and photos into Sanity. Run with `npm run cms:seed`.
// Safe to run again: pages that already exist in Sanity are left alone.
import { createReadStream } from 'node:fs';
import path from 'node:path';

import type { StaticImageData } from 'next/image';
import type { IdentifiedSanityDocumentStub } from 'next-sanity';
import { getCliClient } from 'sanity/cli';

import { defaultTeamContent, type TeamGroup } from '../app/meet-our-team/team-content';
import { defaultNews } from '../app/news/news-content';
import { defaultStory, type StoryPhoto } from '../app/our-story/story-content';
import { defaultResources } from '../app/resources/resources-content';
import { defaultHome, defaultJoin, defaultSiteSettings } from './default-content';
import { apiVersion } from './env';

const client = getCliClient({ apiVersion });

async function uploadPhoto(photo?: StaticImageData, alt?: string) {
  if (!photo) return undefined;

  // Next.js turns an imported photo into an object, but `sanity exec` turns it into
  // the file's path from the project folder
  const file = path.join(process.cwd(), photo as unknown as string);
  const asset = await client.assets.upload('image', createReadStream(file), {
    filename: path.basename(file),
  });
  return { _type: 'image', asset: { _type: 'reference', _ref: asset._id }, alt };
}

const uploadStoryPhoto = (photo?: StoryPhoto) => uploadPhoto(photo?.image, photo?.alt);

// Items in a Sanity list each need a type and a key that's unique within the list
function listItem<T extends object>(type: string, key: string, item: T) {
  return { _type: type, _key: key, ...item };
}

async function teamGroup(id: TeamGroup['id']) {
  const group = defaultTeamContent.teamGroups.find((item) => item.id === id);
  if (!group) throw new Error(`No starting content for ${id}`);

  return {
    title: group.title,
    teams: await Promise.all(
      group.teams.map(async ({ id: teamId, photo, photoAlt, ...team }) =>
        // The key is also the address of the team's section on the Meet Our Team page
        listItem('team', teamId, { ...team, photo: await uploadPhoto(photo, photoAlt) }),
      ),
    ),
  };
}

const pages: Record<string, () => Promise<object>> = {
  async homePage() {
    const { heroPhoto, heroPhotoAlt, ...home } = defaultHome;
    return { ...home, heroPhoto: await uploadPhoto(heroPhoto, heroPhotoAlt) };
  },

  async teamPage() {
    const { leadershipSummary, leaders } = defaultTeamContent;
    return {
      leadershipSummary,
      leaders: await Promise.all(
        leaders.map(async ({ photo, ...leader }, index) =>
          listItem('leader', `leader-${index + 1}`, { ...leader, photo: await uploadPhoto(photo) }),
        ),
      ),
      behindTheScenes: await teamGroup('behind-the-scenes'),
      inTheCommunity: await teamGroup('in-the-community'),
    };
  },

  async storyPage() {
    return {
      ...defaultStory,
      actionPhoto1: await uploadStoryPhoto(defaultStory.actionPhoto1),
      actionPhoto2: await uploadStoryPhoto(defaultStory.actionPhoto2),
      principlesPhoto: await uploadStoryPhoto(defaultStory.principlesPhoto),
      heraldPhoto1: await uploadStoryPhoto(defaultStory.heraldPhoto1),
      heraldPhoto2: await uploadStoryPhoto(defaultStory.heraldPhoto2),
      stats: defaultStory.stats.map((stat, index) => listItem('stat', `stat-${index + 1}`, stat)),
      articles: defaultStory.articles.map((article, index) =>
        listItem('article', `article-${index + 1}`, article),
      ),
      videos: defaultStory.videos.map(({ youtubeId, ...video }, index) =>
        listItem('video', `video-${index + 1}`, {
          ...video,
          youtubeUrl: `https://www.youtube.com/watch?v=${youtubeId}`,
        }),
      ),
    };
  },

  async resourcesPage() {
    return {
      resources: defaultResources.map(({ slug, description, ...resource }) =>
        listItem('resource', slug, {
          ...resource,
          description: description.join('\n\n'),
          slug: { _type: 'slug', current: slug },
        }),
      ),
    };
  },

  joinPage: async () => defaultJoin,
  siteSettings: async () => defaultSiteSettings,
};

async function seed() {
  const existing = new Set(
    await client.fetch<string[]>('*[_id in $ids]._id', { ids: Object.keys(pages) }),
  );
  const documents: IdentifiedSanityDocumentStub[] = [];

  for (const [id, getPage] of Object.entries(pages)) {
    if (!existing.has(id)) documents.push({ _id: id, _type: id, ...(await getPage()) });
  }

  // Starting news is only for a brand new project, so that it doesn't come back once deleted
  if (existing.size === 0) {
    for (const { slug, title, date, summary, body, photo, photoAlt } of defaultNews) {
      documents.push({
        _id: slug,
        _type: 'news',
        slug: { _type: 'slug', current: slug },
        title,
        date,
        summary,
        body: body.join('\n\n'),
        photo: await uploadPhoto(photo, photoAlt),
      });
    }
  }

  const transaction = client.transaction();
  documents.forEach((document) => transaction.createIfNotExists(document));
  if (documents.length > 0) await transaction.commit();

  console.log(`Added: ${documents.map(({ _id }) => _id).join(', ') || 'nothing new'}`);
  if (existing.size > 0) console.log(`Left alone: ${[...existing].join(', ')}`);
}

seed().catch((error) => {
  console.error('Could not add the starting content:', error);
  process.exitCode = 1;
});
