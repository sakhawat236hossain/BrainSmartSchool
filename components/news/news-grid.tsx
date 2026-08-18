'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { news, newsCategories, type NewsItem } from '@/data/news';
import { Reveal } from '@/components/shared/reveal';
import { Button } from '@/components/ui/button';
import { CalendarDays, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function NewsCard({ item }: { item: NewsItem }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="group h-full overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5">
        <div className="relative h-44 overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 rounded-full bg-navy-900/80 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            {item.category}
          </span>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 text-xs text-gold-600">
            <CalendarDays className="h-3.5 w-3.5" />
            {formatDate(item.date)}
          </div>
          <h3 className="mt-2 font-heading text-lg font-semibold leading-snug text-navy-800 group-hover:text-navy-900">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-navy-600">{item.excerpt}</p>
          <button className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-gold-600 transition-colors hover:text-gold-700">
            Read more
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function NewsGrid() {
  const [active, setActive] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState(6);
  const [loading, setLoading] = useState(false);

  const filtered = active === 'All'
    ? news
    : news.filter((n) => n.category === active);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleFilter = (cat: string) => {
    setLoading(true);
    setActive(cat);
    setVisibleCount(6);
    setTimeout(() => setLoading(false), 200);
  };

  const handleLoadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + 6);
      setLoading(false);
    }, 400);
  };

  return (
    <section className="section-py">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">News & Events</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            What’s happening at BrainSmart
          </h2>
          <p className="mt-4 text-navy-600">
            School news, achievements, and community stories — all in one place.
          </p>
        </Reveal>

        {/* Filter tabs */}
        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap justify-center gap-2">
            {newsCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleFilter(cat)}
                className={cn(
                  'rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300',
                  active === cat
                    ? 'bg-navy-800 text-white shadow-md'
                    : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-10 min-h-[400px]">
          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: visibleCount }).map((_, i) => (
                <div key={i} className="animate-pulse rounded-2xl border border-navy-100 bg-white">
                  <div className="h-44 rounded-t-2xl bg-navy-100" />
                  <div className="space-y-3 p-6">
                    <div className="h-3 w-1/3 rounded bg-navy-100" />
                    <div className="h-4 w-3/4 rounded bg-navy-100" />
                    <div className="h-3 w-full rounded bg-navy-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <AnimatePresence mode="popLayout">
                <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {visible.map((item) => (
                    <NewsCard key={item.id} item={item} />
                  ))}
                </motion.div>
              </AnimatePresence>

              {hasMore && (
                <div className="mt-10 text-center">
                  <Button
                    onClick={handleLoadMore}
                    disabled={loading}
                    variant="outline"
                    className="border-navy-200 text-navy-800 hover:bg-navy-50"
                    size="lg"
                  >
                    Load More News
                  </Button>
                </div>
              )}

              {!hasMore && filtered.length > 6 && (
                <p className="mt-8 text-center text-sm text-navy-400">
                  You’ve reached the end of the news.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
