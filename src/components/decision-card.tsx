import type { AnalysisResult } from '@/lib/types';

const decisionTheme = {
  Buy: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-50',
  Consider: 'border-amber-400/25 bg-amber-400/10 text-amber-50',
  Avoid: 'border-rose-400/25 bg-rose-400/10 text-rose-50',
} as const;

export function DecisionCard({ decision, reason }: Pick<AnalysisResult, 'decision' | 'reason'>) {
  const ctaLabel = decision === 'Buy' ? 'Buy / Download' : decision;

  return (
    <section className={`rounded-3xl border p-6 ${decisionTheme[decision]}`}>
      <p className="text-xs uppercase tracking-[0.24em] text-current/75">Final Decision</p>
      <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="text-3xl font-semibold text-white">{ctaLabel}</h2>
        <span className="rounded-full border border-current/20 px-4 py-2 text-sm font-medium text-current">
          {decision}
        </span>
      </div>
      <p className="mt-5 max-w-3xl text-sm leading-6 text-slate-100">{reason}</p>
    </section>
  );
}
