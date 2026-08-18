'use client';

import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Reveal, Stagger, StaggerItem } from '@/components/shared/reveal';
import { Button } from '@/components/ui/button';
import { programs } from '@/data/programs';

export function FeaturedPrograms() {
  return (
    <section className="section-py bg-navy-50/50">
      <div className="container-page">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Academics</span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
              Programs for every stage of the journey
            </h2>
            <p className="mt-4 text-navy-600">
              From the first day of Kindergarten to graduation, our three divisions grow with your child.
            </p>
          </div>
          <Button asChild variant="outline" className="border-navy-200 text-navy-800 hover:bg-navy-50">
            <Link href="/academics">
              Explore Academics
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {programs.map((program) => (
            <StaggerItem key={program.id}>
              <Link href="/academics" className="group block h-full overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold text-navy-900">
                    {program.level}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold text-navy-800">{program.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{program.description}</p>
                  <ul className="mt-4 space-y-2">
                    {program.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-sm text-navy-700">
                        <Check className="h-4 w-4 shrink-0 text-gold-500" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
