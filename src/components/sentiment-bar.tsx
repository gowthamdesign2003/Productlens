export function SentimentBar({ positive, negative }: { positive: number; negative: number }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-white">Sentiment</h2>
        <div className="flex gap-4 text-sm text-slate-300">
          <span>{positive}% positive</span>
          <span>{negative}% negative</span>
        </div>
      </div>
      <div className="mt-5 h-4 overflow-hidden rounded-full bg-slate-800">
        <div className="flex h-full">
          <div className="h-full bg-emerald-400" style={{ width: `${positive}%` }} />
          <div className="h-full bg-rose-400" style={{ width: `${negative}%` }} />
        </div>
      </div>
    </div>
  );
}
