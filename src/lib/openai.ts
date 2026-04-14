import OpenAI from 'openai';

import { getEnv, getOpenAiModel } from '@/lib/env';
import type { RedditPost } from '@/lib/types';
import { analysisSchema } from '@/lib/validators';

function buildDiscussionText(posts: RedditPost[]) {
  return posts
    .map(
      (post, index) =>
        `${index + 1}. Title: ${post.title}\nSubreddit: ${post.subreddit}\nUpvotes: ${post.score}\nContent: ${post.selftext || 'No body text provided.'}`,
    )
    .join('\n\n');
}

export async function analyzeProductDiscussions(product: string, posts: RedditPost[]) {
  const client = new OpenAI({ apiKey: getEnv('openAiApiKey') });
  const discussions = buildDiscussionText(posts);

  const completion = await client.chat.completions.create({
    model: getOpenAiModel(),
    response_format: { type: 'json_object' },
    messages: [
      {
        role: 'system',
        content:
          'You analyze Reddit product discussions and must return valid JSON only. Keep insights concise and grounded in the provided discussion text.',
      },
      {
        role: 'user',
        content: `Analyze the following Reddit discussions about a product. The product may be digital or physical.\n\nReturn JSON:\n{\n  "pros": [],\n  "cons": [],\n  "feature_requests": [],\n  "sentiment": {\n    "positive": number,\n    "negative": number\n  },\n  "decision": "Buy" | "Consider" | "Avoid",\n  "reason": "short explanation"\n}\n\nUse whole-number sentiment values that total 100. Product: ${product}\n\nText:\n${discussions}`,
      },
    ],
  });

  const content = completion.choices[0]?.message?.content;

  if (!content) {
    throw new Error('OpenAI returned an empty analysis response.');
  }

  const parsed = JSON.parse(content);
  return analysisSchema.parse(parsed);
}
