import { createClient, defineQuery } from 'next-sanity';

import { defaultTeamContent, type Leader, type TeamContent, type TeamEntry } from '@/app/meet-our-team/team-content';
import { defaultNews, type NewsItem } from '@/app/news/news-content';
import { defaultStory, type StoryContent, type StoryVideo } from '@/app/our-story/story-content';
import { defaultResources, type Resource } from '@/app/resources/resources-content';
import {
  defaultHome,
  defaultJoin,
  defaultSiteSettings,
  type HomeContent,
  type JoinContent,
  type SiteSettings,
} from './default-content';
import { apiVersion, dataset, projectId } from './env';
import { getYouTubeId } from './youtube';

// Each function below returns published content from Sanity in the shape its page uses.
// If Sanity isn't set up, or the page hasn't been created there, it returns the starting
// content instead. Queries use coalesce() for every field a page can't do without.

// Published edits reach the site within about this many seconds
const REVALIDATE_SECONDS = 60;

// Errors are left to throw, so that Next.js keeps serving the last good version of a page
async function fetchContent<T>(query: string): Promise<T | undefined> {
  if (!projectId) return undefined;

  const client = createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: 'published' });
  const result = await client.fetch<T | null>(query, {}, { next: { revalidate: REVALIDATE_SECONDS } });
  return result === null ? undefined : removeNulls(result);
}

// Sanity returns null for empty fields, which the pages expect to be missing
function removeNulls<T>(value: T): T {
  return JSON.parse(JSON.stringify(value), (_key, item) => item ?? undefined);
}

function toParagraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

// The same shape as an imported image file, so next/image treats both alike.
// Uploads can be huge, so ask for a sensible size.
const IMAGE = `{
  "src": asset->url + "?w=2000&fit=max",
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
}`;
const photo = (field: string) => `select(defined(${field}.asset) => ${field}${IMAGE})`;

const HOME_QUERY = defineQuery(`*[_id == "homePage"][0]{
  "heroTitle": coalesce(heroTitle, ""),
  "heroText": coalesce(heroText, ""),
  "heroPhoto": ${photo('heroPhoto')},
  "heroPhotoAlt": heroPhoto.alt,
  "mission": coalesce(mission, ""),
  "supportText": coalesce(supportText, "")
}`);

export async function getHomeContent(): Promise<HomeContent> {
  return (await fetchContent<HomeContent>(HOME_QUERY)) ?? defaultHome;
}

const NEWS_QUERY = defineQuery(`*[_type == "news" && defined(slug.current)] | order(coalesce(date, "") desc, _id asc){
  "slug": slug.current,
  "title": coalesce(title, ""),
  date,
  "summary": coalesce(summary, ""),
  "body": coalesce(body, ""),
  "photo": ${photo('photo')},
  "photoAlt": photo.alt
}`);

// Newest first
export async function getNews(): Promise<readonly NewsItem[]> {
  const news = await fetchContent<(Omit<NewsItem, 'body'> & { body: string })[]>(NEWS_QUERY);
  return news?.map((item) => ({ ...item, body: toParagraphs(item.body) })) ?? defaultNews;
}

const TEAMS = `coalesce(teams[]{
  "id": _key,
  "title": coalesce(title, ""),
  "summary": coalesce(summary, ""),
  "description": coalesce(description, ""),
  "photo": ${photo('photo')},
  "photoAlt": photo.alt,
  "leads": coalesce(leads, []),
  homeTopic
}, [])`;

const TEAM_QUERY = defineQuery(`*[_id == "teamPage"][0]{
  "leadershipSummary": coalesce(leadershipSummary, ""),
  "leaders": coalesce(leaders[]{
    "name": coalesce(name, ""),
    "position": coalesce(position, ""),
    bio,
    email,
    "photo": ${photo('photo')}
  }, []),
  behindTheScenes{ "title": coalesce(title, ""), "teams": ${TEAMS} },
  inTheCommunity{ "title": coalesce(title, ""), "teams": ${TEAMS} }
}`);

type SanityTeamGroup = { title: string; teams: TeamEntry[] };

export async function getTeamContent(): Promise<TeamContent> {
  const page = await fetchContent<{
    leadershipSummary: string;
    leaders: Leader[];
    behindTheScenes?: SanityTeamGroup;
    inTheCommunity?: SanityTeamGroup;
  }>(TEAM_QUERY);
  if (!page) return defaultTeamContent;

  const emptyGroup = { title: '', teams: [] };
  return {
    leadershipSummary: page.leadershipSummary,
    leaders: page.leaders,
    // The pages' styles rely on these two IDs
    teamGroups: [
      { id: 'behind-the-scenes', ...(page.behindTheScenes ?? emptyGroup) },
      { id: 'in-the-community', ...(page.inTheCommunity ?? emptyGroup) },
    ],
  };
}

const storyPhoto = (field: string) =>
  `"${field}": select(defined(${field}.asset) => { "image": ${field}${IMAGE}, "alt": coalesce(${field}.alt, "") })`;

const STORY_QUERY = defineQuery(`*[_id == "storyPage"][0]{
  "action": coalesce(action, []),
  ${storyPhoto('actionPhoto1')},
  ${storyPhoto('actionPhoto2')},
  "principles": coalesce(principles, []),
  ${storyPhoto('principlesPhoto')},
  principlesCaption,
  statsIntro,
  "stats": coalesce(stats[]{ "figure": coalesce(figure, ""), "text": coalesce(text, "") }, []),
  heraldIntro,
  "articles": coalesce(articles[]{
    "title": coalesce(title, ""), "date": coalesce(date, ""), "overview": coalesce(overview, ""), url
  }, []),
  ${storyPhoto('heraldPhoto1')},
  ${storyPhoto('heraldPhoto2')},
  videoIntro,
  "videos": coalesce(videos[]{
    "title": coalesce(title, ""), "date": coalesce(date, ""), "description": coalesce(description, ""), youtubeUrl
  }, [])
}`);

type SanityStory = Omit<StoryContent, 'videos'> & {
  videos: (Omit<StoryVideo, 'youtubeId'> & { youtubeUrl?: string })[];
};

export async function getStoryContent(): Promise<StoryContent> {
  const story = await fetchContent<SanityStory>(STORY_QUERY);
  if (!story) return defaultStory;

  return {
    ...story,
    videos: story.videos.map(({ youtubeUrl, ...video }) => ({
      ...video,
      youtubeId: youtubeUrl && getYouTubeId(youtubeUrl),
    })),
  };
}

const RESOURCES_QUERY = defineQuery(`*[_id == "resourcesPage"][0]{
  "resources": coalesce(resources[]{
    "slug": coalesce(slug.current, _key),
    category,
    audience,
    "title": coalesce(title, ""),
    releaseDate,
    "description": coalesce(description, ""),
    url
  }, [])
}`);

export async function getResources(): Promise<readonly Resource[]> {
  const page = await fetchContent<{
    resources: (Omit<Resource, 'description'> & { description: string })[];
  }>(RESOURCES_QUERY);

  return (
    page?.resources.map((resource) => ({
      ...resource,
      description: toParagraphs(resource.description),
    })) ?? defaultResources
  );
}

const JOIN_QUERY = defineQuery(`*[_id == "joinPage"][0]{
  "formText": coalesce(formText, ""),
  "eventsText": coalesce(eventsText, ""),
  "mailingListText": coalesce(mailingListText, ""),
  "donateText": coalesce(donateText, ""),
  formUrl,
  fundInfoUrl,
  donateUrl
}`);

export async function getJoinContent(): Promise<JoinContent> {
  return (await fetchContent<JoinContent>(JOIN_QUERY)) ?? defaultJoin;
}

const SITE_SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  email, location, phone, instagramUrl, youtubeUrl, slackUrl
}`);

export async function getSiteSettings(): Promise<SiteSettings> {
  return (await fetchContent<SiteSettings>(SITE_SETTINGS_QUERY)) ?? defaultSiteSettings;
}
