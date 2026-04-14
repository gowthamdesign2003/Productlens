import Link from 'next/link';

import type { RedditPost } from '@/lib/types';

function truncate(text: string) {
  if (!text) return 'No body text available for this post.';
  return text.length > 180 ? `${text.slice(0, 180)}...` : text;
}

export function ReviewList({ reviews }: { reviews: RedditPost[] }) {
  return (
    <div className="grid gap-4">
      {reviews.map((review, index) => (
        <article key={`${review.title}-${index}`} className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-cyan-200">r/{review.subreddit}</p>
              <h2 className="mt-2 text-lg font-semibold text-white">{review.title}</h2>
            </div>
            <div className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-sm text-slate-200">
              {review.score} upvotes
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-300">{truncate(review.selftext)}</p>
          <Link
            href={review.permalink}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex text-sm font-medium text-cyan-300 transition hover:text-cyan-200"
          >
            Open discussion
          </Link>
        </article>
      ))}
    </div>
  );
}
