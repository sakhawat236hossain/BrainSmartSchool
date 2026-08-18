'use client';

import Link from 'next/link';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-navy-800">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://picsum.photos/seed/c63da9fbfc/1920/1267"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-800 to-navy-700" />

      <div className="relative container-page py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="font-heading text-3xl font-bold text-white md:text-4xl text-balance">
            Ready to join BrainSmart School?
          </h2>
          <p className="mt-4 text-lg text-navy-100">
            Applications for the 2026 – 2027 academic year are open. Take the first step toward a future-ready education.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-gold-500 text-navy-900 hover:bg-gold-400 shadow-lg shadow-gold-500/20">
              <Link href="/apply">
                Apply Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 bg-white/5 text-white hover:bg-white/10 backdrop-blur-sm">
              <Link href="/contact">
                <CalendarCheck className="mr-2 h-4 w-4" />
                Schedule a Campus Tour
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
