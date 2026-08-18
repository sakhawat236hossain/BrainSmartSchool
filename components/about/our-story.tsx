'use client';

import { Reveal } from '@/components/shared/reveal';
import { missionVision } from '@/data/about';

export function OurStory() {
  return (
    <section className="section-py bg-navy-50/50">
      <div className="container-page">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Our Story</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            From a converted library to a 12-acre campus
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto mt-8 max-w-3xl">
          <p className="text-lg leading-relaxed text-navy-600 text-balance">
            {missionVision.story}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
