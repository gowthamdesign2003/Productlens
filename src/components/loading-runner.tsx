'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { LATEST_ANALYSIS_STORAGE_KEY } from '@/lib/storage';
import type {
  AnalysisPayload,
  AnalysisResult,
  ProductInputMeta,
  RedditPost,
} from '@/lib/types';

const steps = [
  'Authenticating with Reddit',
  'Fetching product discussions',
  'Summarizing insights with OpenAI',
  'Saving the analysis to Supabase',
];

export function LoadingRunner({ product }: { product: string }) {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        setError('');
        setActiveStep(0);

        const redditResponse = await fetch('/api/reddit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ product }),
        });

        if (!redditResponse.ok) {
          throw new Error((await redditResponse.json()).error || 'Failed to fetch Reddit posts.');
        }

        const { posts, inputMeta } = (await redditResponse.json()) as {
          posts: RedditPost[];
          inputMeta: ProductInputMeta;
        };
        if (!cancelled) setActiveStep(1);

        const analyzeResponse = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ product: inputMeta.normalizedProduct, posts }),
        });

        if (!analyzeResponse.ok) {
          throw new Error((await analyzeResponse.json()).error || 'Failed to analyze Reddit posts.');
        }

        const { analysis } = (await analyzeResponse.json()) as { analysis: AnalysisResult };
        if (!cancelled) setActiveStep(2);

        const saveResponse = await fetch('/api/save', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            product_name: inputMeta.normalizedProduct,
            pros: analysis.pros,
            cons: analysis.cons,
            feature_requests: analysis.feature_requests,
            sentiment_positive: analysis.sentiment.positive,
            sentiment_negative: analysis.sentiment.negative,
            decision: analysis.decision,
            reason: analysis.reason,
          }),
        });

        if (!saveResponse.ok) {
          throw new Error((await saveResponse.json()).error || 'Failed to save the analysis.');
        }

        const { record } = (await saveResponse.json()) as { record: { id: string; created_at: string } };
        if (!cancelled) setActiveStep(3);

        const payload: AnalysisPayload = {
          id: record.id,
          product: inputMeta.normalizedProduct,
          rawInput: inputMeta.rawInput,
          searchQuery: inputMeta.searchQuery,
          sourceType: inputMeta.sourceType,
          sourceUrl: inputMeta.sourceUrl,
          reviews: posts,
          analysis,
          createdAt: record.created_at,
        };

        sessionStorage.setItem(LATEST_ANALYSIS_STORAGE_KEY, JSON.stringify(payload));
        router.replace(`/results?id=${record.id}`);
      } catch (caughtError) {
        const message = caughtError instanceof Error ? caughtError.message : 'Something went wrong while processing this request.';
        if (!cancelled) {
          setError(message);
        }
      }
    }

    if (product) {
      void run();
    }

    return () => {
      cancelled = true;
    };
  }, [product, router]);

  return (
    <section className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center shadow-2xl shadow-cyan-950/20">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-300/20 border-t-cyan-300" />
      </div>
      <h1 className="mt-6 text-3xl font-semibold text-white">Fetching Reddit reviews and analyzing...</h1>
      <p className="mt-3 text-sm text-slate-300">Product: {product}</p>

      <div className="mt-8 grid gap-3 text-left">
        {steps.map((step, index) => {
          const status = index < activeStep ? 'done' : index === activeStep ? 'active' : 'pending';
          return (
            <div
              key={step}
              className={`rounded-2xl border px-4 py-3 text-sm ${
                status === 'done'
                  ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-100'
                  : status === 'active'
                    ? 'border-cyan-400/30 bg-cyan-400/10 text-cyan-100'
                    : 'border-white/10 bg-slate-950/40 text-slate-400'
              }`}
            >
              {step}
            </div>
          );
        })}
      </div>

      {error ? (
        <div className="mt-8 rounded-2xl border border-rose-400/25 bg-rose-400/10 p-4 text-left text-sm text-rose-100">
          <p>{error}</p>
          <Link href="/" className="mt-4 inline-flex font-medium text-white underline underline-offset-4">
            Try another search
          </Link>
        </div>
      ) : null}
    </section>
  );
}
