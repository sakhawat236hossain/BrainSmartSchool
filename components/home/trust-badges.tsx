'use client';

import {
  Award,
  BadgeCheck,
  CalendarDays,
  Globe2,
  GraduationCap,
  UsersRound,
} from 'lucide-react';
import { CountUp } from '@/components/shared/count-up';
import { Reveal } from '@/components/shared/reveal';
import { trustBadges, type TrustBadgeIcon } from '@/data/trust-badges';

const icons: Record<TrustBadgeIcon, typeof Award> = {
  CalendarDays,
  GraduationCap,
  UsersRound,
  Award,
  Globe2,
  BadgeCheck,
};

export function TrustBadges() {
  return (
    <section className="border-y border-navy-100 bg-navy-50 py-8 dark:border-navy-800 dark:bg-navy-900">
      <div className="container-page">
        <Reveal>
          <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-y-0">
            {trustBadges.map((badge) => {
              const Icon = icons[badge.icon];
              return (
                <div
                  key={badge.id}
                  className="flex flex-col items-center px-3 text-center lg:border-r lg:border-navy-200 lg:last:border-r-0 dark:lg:border-navy-700"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/15 text-gold-600 dark:bg-gold-500/20 dark:text-gold-400">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="mt-2.5 font-heading text-xl font-bold text-navy-800 dark:text-white">
                    <CountUp end={badge.value} prefix={badge.prefix} suffix={badge.suffix} />
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-navy-600 dark:text-navy-200">{badge.label}</p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
