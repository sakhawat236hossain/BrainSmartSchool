'use client';

import { Reveal, Stagger, StaggerItem } from '@/components/shared/reveal';
import { milestones } from '@/data/about';

export function Timeline() {
  return (
    <section className="section-py">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Milestones</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            Three decades of growth
          </h2>
          <p className="mt-4 text-navy-600">
            From 48 students in a converted library to 1,240 on a 12-acre campus.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-navy-100 md:left-1/2 md:-translate-x-1/2" />

          <Stagger className="space-y-8 md:space-y-0" stagger={0.1}>
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0;
              return (
                <StaggerItem key={m.year}>
                  <div className={`relative flex items-center gap-6 md:gap-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Dot */}
                    <div className="absolute left-4 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-navy-800 bg-gold-500 md:left-1/2 md:-translate-x-1/2" />

                    {/* Spacer for desktop */}
                    <div className="hidden md:block md:w-1/2" />

                    {/* Card */}
                    <div className={`ml-12 md:ml-0 md:w-1/2 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                      <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-navy-900/5">
                        <span className="inline-block rounded-full bg-navy-800 px-3 py-1 text-xs font-bold text-gold-400">
                          {m.year}
                        </span>
                        <h3 className="mt-3 font-heading text-lg font-semibold text-navy-800">{m.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-navy-600">{m.description}</p>
                      </div>
                    </div>
                  </div>
                  {/* Add spacing between items on desktop */}
                  <div className="hidden md:block md:h-8" />
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
