'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { ReviewList } from '@/components/review-list';
import { LATEST_ANALYSIS_STORAGE_KEY } from '@/lib/storage';
import type { AnalysisPayload } from '@/lib/types';

export function ReviewsView() {
  const [payload, setPayload] = useState<AnalysisPayload | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem(LATEST_ANALYSIS_STORAGE_KEY);
    if (!raw) return;

    const timeoutId = window.setTimeout(() => {
      setPayload(JSON.parse(raw) as AnalysisPayload);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  if (!payload) {
    return (
      <section className="rounded-3xl border border-dashed border-white/15 bg-white/5 p-8 text-slate-300">
        <h1 className="text-2xl font-semibold text-white">No Reddit posts available</h1>
        <p className="mt-3 text-sm leading-6">Run a product search first to load Reddit discussions for review.</p>
        <Link href="/" className="mt-5 inline-flex rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">
          Analyze a Product
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">Source Discussions</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">{payload.product} Reddit Reviews</h1>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          These are the Reddit posts used in the latest analysis. Titles, body text, and upvotes are preserved to help you inspect the evidence behind the summary.
        </p>
      </section>
      <ReviewList reviews={payload.reviews} />
    </div>
  );
}
