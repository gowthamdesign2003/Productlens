import { getEnv } from '@/lib/env';
import { redditPostSchema } from '@/lib/validators';
import type { RedditPost } from '@/lib/types';

const REDDIT_TOKEN_URL = 'https://www.reddit.com/api/v1/access_token';
const REDDIT_SEARCH_URL = 'https://oauth.reddit.com/search';

async function getRedditAccessToken() {
  const credentials = Buffer.from(
    `${getEnv('redditClientId')}:${getEnv('redditClientSecret')}`,
  ).toString('base64');

  const response = await fetch(REDDIT_TOKEN_URL, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': 'ProductLens/1.0',
    },
    body: new URLSearchParams({ grant_type: 'client_credentials' }),
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to authenticate with Reddit.');
  }

  const payload = (await response.json()) as { access_token?: string };

  if (!payload.access_token) {
    throw new Error('Reddit token response did not include an access token.');
  }

  return payload.access_token;
}

export async function fetchRedditPosts(product: string): Promise<RedditPost[]> {
  const token = await getRedditAccessToken();
  const url = new URL(REDDIT_SEARCH_URL);

  url.searchParams.set('q', product);
  url.searchParams.set('type', 'link');
  url.searchParams.set('limit', '12');
  url.searchParams.set('sort', 'relevance');
  url.searchParams.set('t', 'year');

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      'User-Agent': 'ProductLens/1.0',
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch Reddit discussions.');
  }

  const payload = await response.json();
  const children = payload?.data?.children ?? [];

  return children
    .map((item: { data?: Record<string, unknown> }) => ({
      title: String(item.data?.title ?? ''),
      selftext: String(item.data?.selftext ?? ''),
      score: Number(item.data?.score ?? 0),
      permalink: `https://reddit.com${String(item.data?.permalink ?? '')}`,
      subreddit: String(item.data?.subreddit ?? ''),
    }))
    .filter((post: RedditPost) => post.title.trim().length > 0)
    .map((post: RedditPost) => redditPostSchema.parse(post));
}
