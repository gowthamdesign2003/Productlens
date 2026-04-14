import { LoadingRunner } from '@/components/loading-runner';

export default async function LoadingPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product = '' } = await searchParams;

  return <LoadingRunner product={product} />;
}
