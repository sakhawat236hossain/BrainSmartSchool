'use client';

import { Reveal, Stagger, StaggerItem } from '@/components/shared/reveal';
import { coreValues } from '@/data/about';
import {
  Lightbulb, Scale, Award, HeartHandshake, Users, TrendingUp,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Lightbulb, Scale, Award, HeartHandshake, Users, TrendingUp,
};

export function CoreValues() {
  return (
    <section className="section-py">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">What We Stand For</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            Core values that shape every day
          </h2>
          <p className="mt-4 text-navy-600">
            Six values guide our decisions, our teaching, and our community — from the classroom to the boardroom.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value) => {
            const Icon = iconMap[value.icon];
            return (
              <StaggerItem key={value.id}>
                <div className="group h-full rounded-2xl border border-navy-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-xl hover:shadow-navy-900/5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-800 transition-colors duration-300 group-hover:bg-gold-500 group-hover:text-navy-900">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-navy-800">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{value.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
