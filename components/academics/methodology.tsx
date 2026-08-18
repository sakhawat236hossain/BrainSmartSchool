'use client';

import { Reveal, Stagger, StaggerItem } from '@/components/shared/reveal';
import { methodologies } from '@/data/academics';
import {
  Search, UserCheck, Shuffle, ClipboardCheck,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Search, UserCheck, Shuffle, ClipboardCheck,
};

export function Methodology() {
  return (
    <section className="section-py bg-navy-50/50">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">How We Teach</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            Four pillars of our teaching approach
          </h2>
          <p className="mt-4 text-navy-600">
            Great teaching is intentional. Our methodology is built on four research-backed pillars.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {methodologies.map((m) => {
            const Icon = iconMap[m.icon] ?? Search;
            return (
              <StaggerItem key={m.id}>
                <div className="group h-full rounded-2xl border border-navy-100 bg-white p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-xl hover:shadow-navy-900/5">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-800 text-gold-400 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-heading text-base font-semibold text-navy-800">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{m.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
