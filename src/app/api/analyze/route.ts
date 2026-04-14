import { NextResponse } from 'next/server';

import { analyzeProductDiscussions } from '@/lib/openai';
import { redditPostSchema } from '@/lib/validators';
import type { RedditPost } from '@/lib/types';

export async function POST(request: Request) {
  try {
    const { product, posts } = (await request.json()) as {
      product?: string;
      posts?: RedditPost[];
    };

    if (!product?.trim()) {
      return NextResponse.json({ error: 'Product name is required.' }, { status: 400 });
    }

    if (!posts || posts.length === 0) {
      return NextResponse.json({ error: 'At least one Reddit post is required for analysis.' }, { status: 400 });
    }

    const safePosts = posts.map((post) => redditPostSchema.parse(post));
    const analysis = await analyzeProductDiscussions(product.trim(), safePosts);

    return NextResponse.json({ analysis });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to analyze Reddit posts.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
