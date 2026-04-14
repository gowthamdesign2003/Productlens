import { NextResponse } from 'next/server';

import { normalizeProductInput } from '@/lib/product-input';
import { fetchRedditPosts } from '@/lib/reddit';

export async function POST(request: Request) {
  try {
    const { product } = (await request.json()) as { product?: string };

    if (!product?.trim()) {
      return NextResponse.json({ error: 'Product name is required.' }, { status: 400 });
    }

    const inputMeta = normalizeProductInput(product.trim());
    const posts = await fetchRedditPosts(inputMeta.searchQuery);

    return NextResponse.json({ posts, inputMeta });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to fetch Reddit posts.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
