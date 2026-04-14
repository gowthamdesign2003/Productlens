'use client';

import { motion } from 'framer-motion';
import { 
  ArrowDownIcon, 
  ArrowUpIcon, 
  CheckCircle2, 
  Lightbulb, 
  MessageSquare, 
  Star, 
  TrendingUp, 
  XCircle 
} from 'lucide-react';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

import { LATEST_ANALYSIS_STORAGE_KEY } from '@/lib/storage';
import type { AnalysisPayload } from '@/lib/types';
import { cn } from '@/lib/utils';

export function CurrentScrapedData() {
  const [payload, setPayload] = useState<AnalysisPayload | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem(LATEST_ANALYSIS_STORAGE_KEY);
    if (!raw) return;

    // Small delay to ensure sessionStorage is populated after redirect
    const timeoutId = window.setTimeout(() => {
      setPayload(JSON.parse(raw) as AnalysisPayload);
    }, 100);

    return () => window.clearTimeout(timeoutId);
  }, []);

  const metrics = useMemo(() => {
    if (!payload) return null;

    const positive = payload.analysis.sentiment.positive;
    const negative = payload.analysis.sentiment.negative;
    
    // Overall rating based on positive sentiment (1-5 scale)
    const overallRating = Number((1 + (positive / 100) * 4).toFixed(1));
    
    // Usability score based on sentiment and pros/cons balance
    const usabilityScore = Math.max(
      0,
      Math.min(
        100,
        Math.round(
          positive * 0.7 +
            payload.analysis.pros.length * 6 -
            payload.analysis.cons.length * 5 -
            payload.analysis.feature_requests.length * 2,
        ),
      ),
    );

    // Mock trend data based on post scores to create a "modern day graph"
    const trendData = payload.reviews.slice(0, 10).map((review, i) => ({
      x: i,
      y: Math.max(10, Math.min(90, (review.score / 100) * 50 + 40))
    }));

    return {
      positive,
      negative,
      overallRating,
      usabilityScore,
      trendData,
      totalUpvotes: payload.reviews.reduce((sum, review) => sum + review.score, 0),
    };
  }, [payload]);

  if (!payload || !metrics) {
    return (
      <section className="rounded-[2.5rem] border border-white/10 bg-slate-950/40 p-8 shadow-2xl backdrop-blur-xl">
        <div className="text-center">
          <MessageSquare className="mx-auto mb-4 h-12 w-12 text-slate-700" />
          <h2 className="text-xl font-semibold text-white">No active snapshot</h2>
          <p className="mt-2 text-slate-400">Search for a product to see real-time Reddit analysis.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/60 p-8 shadow-2xl backdrop-blur-2xl">
      {/* Decorative background glow */}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-[100px]" />

      <div className="relative z-10 space-y-8">
        {/* Header Section */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500"></span>
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400/80">
                Live Analysis Snapshot
              </p>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {payload.product}
            </h2>
            <p className="text-slate-400">
              Scraped from {payload.reviews.length} discussions on Reddit
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/results?id=${payload.id}`}
              className="flex items-center gap-2 rounded-2xl bg-cyan-500 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-400 hover:scale-[1.02] active:scale-95"
            >
              Full Report
            </Link>
            <Link
              href="/history"
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              History
            </Link>
          </div>
        </div>

        {/* Main Stats Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Overall Rating Card */}
          <div className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-cyan-500/30">
            <div className="mb-4 flex items-center justify-between">
              <Star className="h-5 w-5 text-yellow-400" />
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Overall Rating</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">{metrics.overallRating}</span>
              <span className="text-slate-500">/ 5.0</span>
            </div>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(metrics.overallRating / 5) * 100}%` }}
                className="h-full bg-gradient-to-r from-yellow-500 to-yellow-300" 
              />
            </div>
          </div>

          {/* Usability Card with Circular Graph */}
          <div className="group relative rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-cyan-500/30">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Usability</span>
                <div className="text-3xl font-bold text-white">{metrics.usabilityScore}%</div>
              </div>
              <div className="relative h-14 w-14">
                <svg className="h-full w-full -rotate-90 transform">
                  <circle
                    cx="28"
                    cy="28"
                    r="24"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="text-slate-800"
                  />
                  <motion.circle
                    cx="28"
                    cy="28"
                    r="24"
                    fill="transparent"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeDasharray={2 * Math.PI * 24}
                    initial={{ strokeDashoffset: 2 * Math.PI * 24 }}
                    animate={{ strokeDashoffset: (2 * Math.PI * 24) * (1 - metrics.usabilityScore / 100) }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-cyan-500"
                  />
                </svg>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">User experience score based on feedback balance</p>
          </div>

          {/* Sentiment Card */}
          <div className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-cyan-500/30">
            <div className="mb-4 flex items-center justify-between">
              <TrendingUp className="h-5 w-5 text-indigo-400" />
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Sentiment</span>
            </div>
            <div className="flex items-center justify-between text-sm font-medium">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <ArrowUpIcon className="h-3 w-3" />
                {metrics.positive}%
              </div>
              <div className="flex items-center gap-1.5 text-rose-400">
                <ArrowDownIcon className="h-3 w-3" />
                {metrics.negative}%
              </div>
            </div>
            <div className="mt-4 flex h-2 gap-1 overflow-hidden rounded-full bg-slate-800">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${metrics.positive}%` }}
                className="bg-emerald-500" 
              />
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${metrics.negative}%` }}
                className="bg-rose-500" 
              />
            </div>
          </div>

          {/* Engagement Card with Trend Line */}
          <div className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-cyan-500/30">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Engagement Trend</span>
              <span className="text-xs font-bold text-white">{metrics.totalUpvotes.toLocaleString()} upvotes</span>
            </div>
            <div className="h-16 w-full">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
                <motion.path
                  d={`M ${metrics.trendData.map(p => `${(p.x / 9) * 100},${100 - p.y}`).join(' L ')}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  className="text-cyan-500/50"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
                <motion.path
                  d={`M ${metrics.trendData.map(p => `${(p.x / 9) * 100},${100 - p.y}`).join(' L ')} L 100,100 L 0,100 Z`}
                  fill="url(#gradient)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgb(6, 182, 212)" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="rgb(6, 182, 212)" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        {/* Qualitative Insights Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Pros */}
          <div className="rounded-3xl bg-emerald-500/5 border border-emerald-500/10 p-6">
            <div className="mb-4 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400">Key Strengths</h3>
            </div>
            <ul className="space-y-3">
              {payload.analysis.pros.slice(0, 4).map((pro, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/40" />
                  {pro}
                </li>
              ))}
            </ul>
          </div>

          {/* Cons */}
          <div className="rounded-3xl bg-rose-500/5 border border-rose-500/10 p-6">
            <div className="mb-4 flex items-center gap-2">
              <XCircle className="h-5 w-5 text-rose-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-rose-400">Weaknesses</h3>
            </div>
            <ul className="space-y-3">
              {payload.analysis.cons.slice(0, 4).map((con, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500/40" />
                  {con}
                </li>
              ))}
            </ul>
          </div>

          {/* Features/Suggestions */}
          <div className="rounded-3xl bg-indigo-500/5 border border-indigo-500/10 p-6">
            <div className="mb-4 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-indigo-400" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-400">Suggestions</h3>
            </div>
            <ul className="space-y-3">
              {payload.analysis.feature_requests.slice(0, 4).map((feature, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500/40" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
