import { ResultsView } from '@/components/results-view';

export default async function ResultsPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;

  return <ResultsView requestedId={id} />;
}
