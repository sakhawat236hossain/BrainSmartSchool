'use client';

import { Reveal, Stagger, StaggerItem } from '@/components/shared/reveal';
import { siteConfig } from '@/data/site';
import { Award, BadgeCheck, ShieldCheck, Clock } from 'lucide-react';

const trustItems = [
  {
    icon: BadgeCheck,
    title: 'Cognia Accredited',
    description: 'Internationally recognized accreditation',
  },
  {
    icon: Award,
    title: 'NAIS Member',
    description: 'National Association of Independent Schools',
  },
    {
    icon: ShieldCheck,
    title: 'State Approved',
    description: 'State Board of Education approved',
  },
  {
    icon: Clock,
    title: '30 Years Strong',
    description: 'Three decades of educational excellence',
  },
];

export function TrustSignals() {
  return (
    <section className="section-py">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Why Apply Now</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            A school you can trust
          </h2>
          <p className="mt-4 text-navy-600">
            Applications for 2026 – 2027 are open. Priority deadline is January 15, 2026.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => (
            <StaggerItem key={item.title}>
              <div className="flex h-full flex-col items-center rounded-2xl border border-navy-100 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold-300 hover:shadow-xl hover:shadow-navy-900/5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
                  <item.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-heading text-sm font-semibold text-navy-800">{item.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-navy-500">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
