'use client';

import { Reveal } from '@/components/shared/reveal';
import { leadership } from '@/data/about';
import { Quote } from 'lucide-react';

export function Leadership() {
  return (
    <section className="section-py bg-navy-900 text-white overflow-hidden">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="relative mx-auto max-w-sm">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src={leadership.photo}
                  alt={leadership.name}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 rounded-xl bg-gold-500 px-5 py-3 shadow-lg">
                <p className="font-heading text-sm font-bold text-navy-900">{leadership.title}</p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-3">
            <Reveal delay={0.1}>
              <Quote className="h-10 w-10 text-gold-500/60" />
              <blockquote className="mt-4 text-xl leading-relaxed text-navy-100 md:text-2xl">
                {leadership.message}
              </blockquote>
              <div className="mt-6">
                <p className="font-heading text-lg font-bold text-white">{leadership.name}</p>
                <p className="text-sm text-gold-400">{leadership.title}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
