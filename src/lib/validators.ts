import { z } from 'zod';

export const redditPostSchema = z.object({
  title: z.string(),
  selftext: z.string(),
  score: z.number(),
  permalink: z.string(),
  subreddit: z.string(),
});

export const analysisSchema = z.object({
  pros: z.array(z.string()).default([]),
  cons: z.array(z.string()).default([]),
  feature_requests: z.array(z.string()).default([]),
  sentiment: z.object({
    positive: z.number().min(0).max(100),
    negative: z.number().min(0).max(100),
  }),
  decision: z.enum(['Buy', 'Consider', 'Avoid']),
  reason: z.string(),
});

export const saveAnalysisSchema = z.object({
  product_name: z.string().min(1),
  pros: z.array(z.string()),
  cons: z.array(z.string()),
  feature_requests: z.array(z.string()),
  sentiment_positive: z.number().int().min(0).max(100),
  sentiment_negative: z.number().int().min(0).max(100),
  decision: z.enum(['Buy', 'Consider', 'Avoid']),
  reason: z.string(),
});
