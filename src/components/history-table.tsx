import type { SavedAnalysis } from '@/lib/types';

export function HistoryTable({ records }: { records: SavedAnalysis[] }) {
  if (records.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-white/15 bg-white/5 p-8 text-sm text-slate-300">
        No saved analyses yet. Run a product search to start building your history.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
      <table className="min-w-full divide-y divide-white/10 text-left text-sm">
        <thead className="bg-slate-950/50 text-slate-300">
          <tr>
            <th className="px-5 py-4 font-medium">Product</th>
            <th className="px-5 py-4 font-medium">Date</th>
            <th className="px-5 py-4 font-medium">Positive</th>
            <th className="px-5 py-4 font-medium">Negative</th>
            <th className="px-5 py-4 font-medium">Decision</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10 text-slate-100">
          {records.map((record) => (
            <tr key={record.id}>
              <td className="px-5 py-4 font-medium">{record.product_name}</td>
              <td className="px-5 py-4 text-slate-300">{new Date(record.created_at).toLocaleString()}</td>
              <td className="px-5 py-4">{record.sentiment_positive}%</td>
              <td className="px-5 py-4">{record.sentiment_negative}%</td>
              <td className="px-5 py-4">{record.decision}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
