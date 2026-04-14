import type { ReactNode } from 'react';

const accentMap = {
  green: 'border-emerald-400/20 bg-emerald-400/8 text-emerald-50',
  red: 'border-rose-400/20 bg-rose-400/8 text-rose-50',
  blue: 'border-sky-400/20 bg-sky-400/8 text-sky-50',
} as const;

export function InsightCard({
  title,
  items,
  accent,
  emptyState,
  footer,
}: {
  title: string;
  items: string[];
  accent: keyof typeof accentMap;
  emptyState: string;
  footer?: ReactNode;
}) {
  return (
    <section className={`rounded-3xl border p-6 ${accentMap[accent]}`}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        <span className="rounded-full border border-current/15 px-3 py-1 text-xs uppercase tracking-[0.2em] text-current/75">
          {items.length} items
        </span>
      </div>
      <div className="mt-5 space-y-3">
        {items.length > 0 ? (
          items.map((item) => (
            <div key={item} className="rounded-2xl border border-current/10 bg-black/10 px-4 py-3 text-sm leading-6 text-slate-100">
              {item}
            </div>
          ))
        ) : (
          <p className="rounded-2xl border border-current/10 bg-black/10 px-4 py-3 text-sm text-slate-300">{emptyState}</p>
        )}
      </div>
      {footer ? <div className="mt-4 text-sm text-slate-300">{footer}</div> : null}
    </section>
  );
}
