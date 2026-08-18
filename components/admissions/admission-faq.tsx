'use client';

import { Reveal } from '@/components/shared/reveal';
import { admissionFaqs } from '@/data/admissions';
import {
  Accordion, AccordionItem, AccordionTrigger, AccordionContent,
} from '@/components/ui/accordion';

export function AdmissionFaq() {
  return (
    <section className="section-py bg-navy-50/50">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Questions & Answers</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-navy-600">
            Can’t find the answer you’re looking for? Reach out to our admissions team anytime.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-3xl">
          <div className="rounded-2xl border border-navy-100 bg-white px-6 py-2 shadow-sm">
            <Accordion type="single" collapsible className="w-full">
              {admissionFaqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id} className="border-navy-100">
                  <AccordionTrigger className="font-heading text-base font-medium text-navy-800 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-navy-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
