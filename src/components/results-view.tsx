'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

import { DecisionCard } from '@/components/decision-card';
import { InsightCard } from '@/components/insight-card';
import { SentimentBar } from '@/components/sentiment-bar';
import { LATEST_ANALYSIS_STORAGE_KEY } from '@/lib/storage';
import type { AnalysisPayload } from '@/lib/types';

export function ResultsView({ requestedId }: { requestedId?: string }) {
  const [payload, setPayload] = useState<AnalysisPayload | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem(LATEST_ANALYSIS_STORAGE_KEY);
    if (!raw) return;

    const parsed = JSON.parse(raw) as AnalysisPayload;

    const nextPayload =
      !requestedId || !parsed.id || requestedId === parsed.id ? parsed : null;
    const timeoutId = window.setTimeout(() => setPayload(nextPayload), 0);

    return () => window.clearTimeout(timeoutId);
  }, [requestedId]);

  const stats = useMemo(() => {
    if (!payload) return null;
    return {
      reviewCount: payload.reviews.length,
      totalUpvotes: payload.reviews.reduce((sum, review) => sum + review.score, 0),
    };
  }, [payload]);

  if (!payload) {
    return (
      <section className="rounded-3xl border border-dashed border-white/15 bg-white/5 p-8 text-slate-300">
        <h1 className="text-2xl font-semibold text-white">No analysis loaded</h1>
        <p className="mt-3 text-sm leading-6">
          The latest analysis is stored for the current browser session. Run a new product search to view results and reviews.
        </p>
        <Link href="/" className="mt-5 inline-flex rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">
          Start New Analysis
        </Link>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">Analysis Result</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">{payload.product}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
            Structured from Reddit discussions and AI analysis. Explore the reviews page to inspect the original posts behind this summary.
          </p>
        </div>
        <div className="grid gap-3 rounded-3xl border border-white/10 bg-slate-950/40 p-5 text-sm text-slate-200 sm:grid-cols-2 lg:min-w-80">
          <div>
            <p className="text-slate-400">Posts analyzed</p>
            <p className="mt-2 text-2xl font-semibold text-white">{stats?.reviewCount ?? 0}</p>
          </div>
          <div>
            <p className="text-slate-400">Total upvotes</p>
            <p className="mt-2 text-2xl font-semibold text-white">{stats?.totalUpvotes ?? 0}</p>
          </div>
        </div>
      </section>

      <DecisionCard decision={payload.analysis.decision} reason={payload.analysis.reason} />
      <SentimentBar positive={payload.analysis.sentiment.positive} negative={payload.analysis.sentiment.negative} />

      <div className="grid gap-6 xl:grid-cols-3">
        <InsightCard
          title="Pros"
          items={payload.analysis.pros}
          accent="green"
          emptyState="No clear advantages were consistently mentioned in the discussions."
        />
        <InsightCard
          title="Cons"
          items={payload.analysis.cons}
          accent="red"
          emptyState="No major drawbacks were consistently mentioned in the discussions."
        />
        <InsightCard
          title="Feature Requests"
          items={payload.analysis.feature_requests}
          accent="blue"
          emptyState="No recurring feature requests showed up in the Reddit data."
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/reviews" className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950">
          View Reddit Posts
        </Link>
        <Link href="/history" className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200">
          View Saved History
        </Link>
      </div>
    </div>
  );
}
