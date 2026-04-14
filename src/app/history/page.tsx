import { HistoryTable } from '@/components/history-table';
import type { SavedAnalysis } from '@/lib/types';

async function getHistory() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const response = await fetch(`${baseUrl}/api/history`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch saved analysis history.');
  }

  const { records } = (await response.json()) as { records: SavedAnalysis[] };
  return records;
}

export default async function HistoryPage() {
  const records = await getHistory();

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8">
        <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">Saved Analyses</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white">Analysis History</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
          Every completed product analysis is stored in Supabase with sentiment and decision metadata for later reference.
        </p>
      </section>
      <HistoryTable records={records} />
    </div>
  );
}
