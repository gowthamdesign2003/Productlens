'use client';

import { useRouter } from 'next/navigation';
import type { ComponentProps } from 'react';
import { useState } from 'react';

type FormSubmitEvent = Parameters<NonNullable<ComponentProps<'form'>['onSubmit']>>[0];

export function HeroSearch() {
  const router = useRouter();
  const [product, setProduct] = useState('');
  const [error, setError] = useState('');

  function onSubmit(event: FormSubmitEvent) {
    event.preventDefault();

    if (!product.trim()) {
      setError('Enter a product name or paste a product link to analyze.');
      return;
    }

    setError('');
    router.push(`/loading?product=${encodeURIComponent(product.trim())}`);
  }

  return (
    <section className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.92),rgba(8,47,73,0.7))] px-6 py-14 text-center shadow-2xl shadow-cyan-950/30 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Product insights from real Reddit discussions
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-300">
          Search any app, gadget, software tool, or physical product to uncover pros, cons, feature requests, and a simple Buy, Consider, or Avoid recommendation.
        </p>

        <form
          onSubmit={onSubmit}
          className="mx-auto mt-10 flex max-w-2xl flex-col items-center gap-4 rounded-[1.75rem] border border-white/10 bg-slate-950/55 p-5 sm:flex-row sm:items-stretch"
        >
          <input
            id="product"
            value={product}
            onChange={(event) => setProduct(event.target.value)}
            placeholder="Product name or product URL"
            className="w-full rounded-2xl border border-white/10 bg-slate-900/80 px-5 py-4 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/70"
          />
          <button
            type="submit"
            className="rounded-2xl bg-cyan-400 px-8 py-4 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Analyze
          </button>
        </form>

        {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-300">
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Name or URL input</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Reddit scraping</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">OpenAI analysis</span>
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Supabase history</span>
        </div>
      </div>
    </section>
  );
}
