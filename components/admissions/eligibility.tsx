'use client';

import { Reveal } from '@/components/shared/reveal';
import { eligibilityData } from '@/data/admissions';
import {
  Table, TableHeader, TableBody, TableHead, TableRow, TableCell,
} from '@/components/ui/table';
import {
  Accordion, AccordionItem, AccordionTrigger, AccordionContent,
} from '@/components/ui/accordion';

export function Eligibility() {
  return (
    <section className="section-py bg-navy-50/50">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Who Can Apply</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            Eligibility by grade level
          </h2>
          <p className="mt-4 text-navy-600">
            Requirements vary by grade. Here is what to expect at each level of entry.
          </p>
        </Reveal>

        {/* Desktop: table */}
        <Reveal delay={0.1} className="mt-10 hidden md:block">
          <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="border-navy-100 bg-navy-50/50">
                  <TableHead className="font-heading text-sm font-semibold text-navy-800">Grade Level</TableHead>
                  <TableHead className="font-heading text-sm font-semibold text-navy-800">Age Requirement</TableHead>
                  <TableHead className="font-heading text-sm font-semibold text-navy-800">Assessment</TableHead>
                  <TableHead className="font-heading text-sm font-semibold text-navy-800">Documents Required</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {eligibilityData.map((row) => (
                  <TableRow key={row.grade} className="border-navy-100">
                    <TableCell className="font-medium text-navy-800">{row.grade}</TableCell>
                    <TableCell className="text-navy-600">{row.ageBy}</TableCell>
                    <TableCell className="text-navy-600">{row.assessment}</TableCell>
                    <TableCell className="text-navy-600">{row.documents}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Reveal>

        {/* Mobile: accordion */}
        <Reveal delay={0.1} className="mt-10 md:hidden">
          <Accordion type="single" collapsible className="rounded-2xl border border-navy-100 bg-white px-4">
            {eligibilityData.map((row) => (
              <AccordionItem key={row.grade} value={row.grade} className="border-navy-100">
                <AccordionTrigger className="font-heading text-base font-semibold text-navy-800">
                  {row.grade}
                </AccordionTrigger>
                <AccordionContent className="space-y-3 pt-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">Age Requirement</p>
                    <p className="mt-1 text-sm text-navy-600">{row.ageBy}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">Assessment</p>
                    <p className="mt-1 text-sm text-navy-600">{row.assessment}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">Documents Required</p>
                    <p className="mt-1 text-sm text-navy-600">{row.documents}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
