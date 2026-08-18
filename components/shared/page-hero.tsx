'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronRight, Sparkles } from 'lucide-react';
import { type ReactNode } from 'react';

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  children?: ReactNode;
};

const ease = [0.22, 1, 0.36, 1] as const;

export function PageHero({ eyebrow, title, description, image, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      <div className="absolute inset-0">
        <img src={image} alt="" className="h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,26,43,0.98)_0%,rgba(6,26,43,0.9)_46%,rgba(6,26,43,0.58)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_28%,rgba(212,164,55,0.24),transparent_20%),radial-gradient(circle_at_22%_118%,rgba(58,107,163,0.28),transparent_38%)]" />
      </div>

      <div className="absolute -right-16 top-10 h-64 w-64 rounded-full border border-white/10 sm:h-80 sm:w-80" />
      <div className="absolute right-14 top-24 hidden h-36 w-36 rounded-full border border-gold-400/25 lg:block" />
      <div className="absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-background to-transparent" />

      <div className="relative container-page py-14 sm:py-16 md:py-20 lg:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1fr)_250px]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, ease }} className="max-w-3xl">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-navy-200">
              <Link href="/" className="transition-colors hover:text-white">Home</Link>
              <ChevronRight className="h-3.5 w-3.5 text-gold-400" />
              <span className="text-white">{eyebrow ?? title}</span>
            </nav>

            {eyebrow && <div className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300"><span className="h-px w-7 bg-gold-400" />{eyebrow}</div>}
            <h1 className="mt-4 max-w-3xl font-heading text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl text-balance">{title}</h1>
            {description && <p className="mt-5 max-w-2xl text-base leading-7 text-navy-100 sm:text-lg sm:leading-8">{description}</p>}
            {children && <div className="mt-7">{children}</div>}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: 0.14, ease }} className="hidden justify-self-end rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md lg:block">
            <Sparkles className="h-5 w-5 text-gold-300" />
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.16em] text-gold-200">Discover BrainSmart</p>
            <p className="mt-2 max-w-[190px] font-heading text-lg font-semibold leading-snug text-white">Purposeful learning. Lasting confidence.</p>
            <Link href="/contact" className="mt-5 flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-gold-200">Plan a visit <ArrowUpRight className="h-4 w-4" /></Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
