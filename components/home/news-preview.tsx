'use client';

import Link from 'next/link';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from '@/components/shared/reveal';
import { Button } from '@/components/ui/button';
import { news } from '@/data/news';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function NewsPreview() {
  return (
    <section className="section-py">
      <div className="container-page">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Latest News</span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
              What’s happening at BrainSmart
            </h2>
          </div>
          <Button asChild variant="outline" className="border-navy-200 text-navy-800 hover:bg-navy-50">
            <Link href="/news">
              View all news
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {news.map((item) => (
            <StaggerItem key={item.id}>
              <Link href="/news" className="group block h-full overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5">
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
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
