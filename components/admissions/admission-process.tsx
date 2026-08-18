'use client';

import { Reveal, Stagger, StaggerItem } from '@/components/shared/reveal';
import { admissionSteps } from '@/data/admissions';
import {
  HelpCircle, FileText, ClipboardCheck, CheckCircle2,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  HelpCircle, FileText, ClipboardCheck, CheckCircle2,
};

export function AdmissionProcess() {
  return (
    <section className="section-py">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">How to Apply</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            A clear, four-step process
          </h2>
          <p className="mt-4 text-navy-600">
            From first inquiry to first day of school — we guide you through every step.
          </p>
        </Reveal>

        {/* Desktop: horizontal timeline */}
        <div className="mt-14 hidden md:block">
          <div className="relative">
            <div className="absolute left-0 right-0 top-12 h-0.5 bg-navy-100" />
            <Stagger className="grid grid-cols-4 gap-6">
              {admissionSteps.map((step) => {
                const Icon = iconMap[step.icon] ?? HelpCircle;
                return (
                  <StaggerItem key={step.id}>
                    <div className="flex flex-col items-center text-center">
                      <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-4 border-navy-50 bg-white shadow-lg">
                        <Icon className="h-9 w-9 text-navy-800" />
                        <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-xs font-bold text-navy-900">
                          {step.step}
                        </span>
                      </div>
                      <h3 className="mt-5 font-heading text-lg font-semibold text-navy-800">{step.title}</h3>
                      <span className="mt-1 text-xs font-medium text-gold-600">{step.duration}</span>
                      <p className="mt-2 text-sm leading-relaxed text-navy-600">{step.description}</p>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="mt-10 md:hidden">
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-navy-100" />
            <Stagger className="space-y-6">
              {admissionSteps.map((step) => {
                const Icon = iconMap[step.icon] ?? HelpCircle;
                return (
                  <StaggerItem key={step.id}>
                    <div className="relative flex gap-5">
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-4 border-navy-50 bg-white shadow-md">
                        <Icon className="h-5 w-5 text-navy-800" />
                      </div>
                      <div className="pt-1">
                        <div className="flex items-center gap-2">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-500 text-[10px] font-bold text-navy-900">
                            {step.step}
                          </span>
                          <h3 className="font-heading text-base font-semibold text-navy-800">{step.title}</h3>
                        </div>
                        <span className="mt-0.5 block text-xs font-medium text-gold-600">{step.duration}</span>
                        <p className="mt-2 text-sm leading-relaxed text-navy-600">{step.description}</p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </div>
      </div>
    </section>
  );
}
