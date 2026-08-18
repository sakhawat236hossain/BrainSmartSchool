import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { NewsGrid } from '@/components/news/news-grid';

export const metadata: Metadata = {
  title: 'News & Events',
  description:
    'The latest news, achievements, and community stories from BrainSmart School. Filter by category and load more articles.',
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="News & Events"
        title="What’s happening at BrainSmart"
        description="School news, achievements, and community stories — stay connected to everything happening across our campus."
        image="https://picsum.photos/seed/f62c0c57d8/1920/1267"
      />
      <NewsGrid />
    </>
  );
}
