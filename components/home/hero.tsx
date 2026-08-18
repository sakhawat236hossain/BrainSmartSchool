'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, BookOpen, CalendarCheck, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/data/site';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      <div className="absolute inset-0">
        <img src="https://picsum.photos/seed/65d33db202/1920/1267" alt="Students walking across a sunlit school campus" className="h-full w-full object-cover object-center opacity-45" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,26,43,0.98)_0%,rgba(6,26,43,0.91)_43%,rgba(6,26,43,0.48)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_34%,rgba(212,164,55,0.24),transparent_23%),radial-gradient(circle_at_30%_110%,rgba(58,107,163,0.25),transparent_38%)]" />
      </div>

      <div className="absolute -right-24 top-16 h-80 w-80 rounded-full border border-white/10" />
      <div className="absolute -right-4 top-28 h-56 w-56 rounded-full border border-gold-400/20" />
      <div className="absolute bottom-0 left-0 h-28 w-full bg-gradient-to-t from-navy-950 to-transparent" />

      <div className="relative container-page grid min-h-[650px] items-center gap-12 py-16 md:min-h-[690px] md:py-20 lg:grid-cols-[minmax(0,1.15fr)_360px] lg:gap-16 lg:py-24">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease }} className="inline-flex items-center gap-2 rounded-full border border-gold-300/25 bg-gold-400/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-gold-200 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" /> Applications open for 2026–27
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.08, ease }} className="mt-6 max-w-2xl font-heading text-4xl font-bold leading-[1.07] tracking-[-0.035em] text-white sm:text-5xl lg:text-[4.2rem]">
            {siteConfig.tagline}<span className="text-gold-300">.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.16, ease }} className="mt-6 max-w-xl text-base leading-7 text-navy-100 sm:text-lg sm:leading-8">
            A premier K–12 school where curious minds grow into confident, compassionate leaders—through small classes, exceptional faculty, and a future-ready curriculum.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.24, ease }} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 bg-gold-400 px-6 text-navy-950 shadow-lg shadow-gold-500/20 hover:bg-gold-300"><Link href="/apply">Start your application <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline" className="h-12 border-white/25 bg-white/5 px-6 text-white hover:border-white/45 hover:bg-white/10 hover:text-white backdrop-blur-sm"><Link href="/contact"><CalendarCheck className="mr-2 h-4 w-4" />Book a campus tour</Link></Button>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.4 }} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm text-navy-100">
            <span className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-gold-300" /> Cognia accredited</span>
            <span className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-gold-300" /> Est. {siteConfig.established}</span>
          </motion.div>
        </div>

        <motion.aside initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.22, ease }} className="hidden self-center rounded-2xl border border-white/20 bg-white/10 p-6 shadow-2xl shadow-navy-950/40 backdrop-blur-md lg:block">
          <div className="flex items-start justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-400 text-navy-950 shadow-lg shadow-gold-400/20"><BookOpen className="h-5 w-5" /></div><span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-200">Admissions</span></div>
          <p className="mt-7 text-sm font-medium text-gold-200">Plan your next step</p>
          <h2 className="mt-2 font-heading text-2xl font-semibold leading-tight text-white">A school that sees every child.</h2>
          <p className="mt-3 text-sm leading-6 text-navy-100">Meet our educators, explore our campus, and find the right learning path for your family.</p>
          <Link href="/admissions" className="mt-6 flex items-center justify-between border-t border-white/15 pt-4 text-sm font-semibold text-white transition-colors hover:text-gold-200">Explore admissions <ArrowRight className="h-4 w-4" /></Link>
        </motion.aside>
      </div>
    </section>
  );
}
