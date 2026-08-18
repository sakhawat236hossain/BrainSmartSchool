'use client';

import { Reveal } from '@/components/shared/reveal';
import { missionVision } from '@/data/about';
import { Target, Eye } from 'lucide-react';

export function MissionVision() {
  return (
    <section className="section-py">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl shadow-xl shadow-navy-900/10">
              <img
                src={missionVision.image}
                alt="Students collaborating in a bright classroom"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-900/80 to-transparent p-6">
                <p className="text-sm font-medium text-white">
                  “Every child is known — not just by name, but by mind, heart, and dream.”
                </p>
              </div>
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-800 text-gold-400">
                    <Target className="h-5 w-5" />
                  </span>
                  <h2 className="font-heading text-xl font-semibold text-navy-800">Our Mission</h2>
                </div>
                <p className="mt-3 text-navy-600 leading-relaxed">{missionVision.mission}</p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500 text-navy-900">
                    <Eye className="h-5 w-5" />
                  </span>
                  <h2 className="font-heading text-xl font-semibold text-navy-800">Our Vision</h2>
                </div>
                <p className="mt-3 text-navy-600 leading-relaxed">{missionVision.vision}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
