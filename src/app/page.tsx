import { CurrentScrapedData } from '@/components/current-scraped-data';
import { HeroSearch } from '@/components/hero-search';

export default function HomePage() {
  return (
    <div className="space-y-8">
      <HeroSearch />
      <CurrentScrapedData />
    </div>
  );
}
