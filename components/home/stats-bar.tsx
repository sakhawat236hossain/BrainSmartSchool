'use client';

import { CountUp } from '@/components/shared/count-up';
import { Reveal } from '@/components/shared/reveal';
import { stats } from '@/data/stats';

export function StatsBar() {
  return (
    <section className="relative z-10 -mt-8">
      <div className="container-page">
        <Reveal className="rounded-2xl border border-navy-100 bg-white p-6 shadow-xl shadow-navy-900/5 md:p-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.id} className="text-center">
                <div className="font-heading text-3xl font-bold text-navy-800 md:text-4xl">
                  <CountUp end={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
                </div>
                <div className="mt-1.5 text-xs font-medium uppercase tracking-wider text-gold-600 md:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
