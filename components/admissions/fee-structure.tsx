'use client';

import { Reveal } from '@/components/shared/reveal';
import { feeStructure } from '@/data/admissions';
import {
  Table, TableHeader, TableBody, TableHead, TableRow, TableCell,
} from '@/components/ui/table';
import { Download, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function FeeStructure() {
  return (
    <section className="section-py">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Tuition & Fees</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            Transparent annual costs
          </h2>
          <p className="mt-4 text-navy-600">
            Below is an illustrative breakdown of annual costs per grade level. Financial aid is available.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          {/* Desktop: table */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="border-navy-100 bg-navy-800">
                  <TableHead className="font-heading text-sm font-semibold text-white">Grade Level</TableHead>
                  <TableHead className="font-heading text-sm font-semibold text-white">Application Fee</TableHead>
                  <TableHead className="font-heading text-sm font-semibold text-white">Tuition</TableHead>
                  <TableHead className="font-heading text-sm font-semibold text-white">Technology Fee</TableHead>
                  <TableHead className="font-heading text-sm font-semibold text-gold-400">Annual Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {feeStructure.map((row) => (
                  <TableRow key={row.grade} className="border-navy-100">
                    <TableCell className="font-medium text-navy-800">{row.grade}</TableCell>
                    <TableCell className="text-navy-600">{row.applicationFee}</TableCell>
                    <TableCell className="text-navy-600">{row.tuition}</TableCell>
                    <TableCell className="text-navy-600">{row.technologyFee}</TableCell>
                    <TableCell className="font-heading font-semibold text-navy-900">{row.total}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile: stacked cards */}
          <div className="md:hidden space-y-4">
            {feeStructure.map((row) => (
              <div key={row.grade} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
                <h3 className="font-heading text-base font-semibold text-navy-800">{row.grade}</h3>
                <div className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-navy-500">Application Fee</span>
                    <span className="text-navy-700">{row.applicationFee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-500">Tuition</span>
                    <span className="text-navy-700">{row.tuition}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-navy-500">Technology Fee</span>
                    <span className="text-navy-700">{row.technologyFee}</span>
                  </div>
                  <div className="flex justify-between border-t border-navy-100 pt-2">
                    <span className="font-semibold text-navy-800">Annual Total</span>
                    <span className="font-heading font-bold text-navy-900">{row.total}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Disclaimer + brochure */}
          <div className="mt-8 flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="flex items-start gap-3 text-sm text-navy-500">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              <p className="max-w-xl">
                Figures shown are illustrative for demonstration purposes. Actual costs may vary.
                Approximately 22% of families receive need-based financial aid.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="border-navy-200 text-navy-800 hover:bg-navy-50 shrink-0"
            >
              <a href="#" onClick={(e) => e.preventDefault()}>
                <Download className="mr-2 h-4 w-4" />
                Download Brochure (PDF)
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
