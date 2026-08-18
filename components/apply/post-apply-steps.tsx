'use client';

import { Reveal, Stagger, StaggerItem } from '@/components/shared/reveal';
import { Mail, PhoneCall, UserCheck } from 'lucide-react';

const steps = [
  {
    icon: Mail,
    title: 'We receive your inquiry',
    description: 'Our admissions team reviews your form and reaches out within two business days to answer questions and schedule a visit.',
  },
  {
    icon: PhoneCall,
    title: 'We schedule a visit',
    description: 'You and your child come to campus for a tour, a shadow day, and a grade-appropriate assessment.',
  },
  {
    icon: UserCheck,
    title: 'You get a decision',
    description: 'Within four to six weeks of your completed application, you receive your admission decision and enrollment instructions.',
  },
];

export function PostApplySteps() {
  return (
    <section className="section-py bg-navy-50/50">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">What Happens Next</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            After you apply
          </h2>
          <p className="mt-4 text-navy-600">
            Three simple steps from inquiry to enrollment — we are with you the whole way.
          </p>
        </Reveal>

        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <StaggerItem key={step.title}>
              <div className="relative h-full rounded-2xl border border-navy-100 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-navy-900/5">
                <span className="absolute -top-3 left-7 flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-xs font-bold text-navy-900">
                  {i + 1}
                </span>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-gold-400">
                  <step.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-navy-800">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
