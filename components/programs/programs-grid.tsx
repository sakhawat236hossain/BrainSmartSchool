'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { extracurriculars, programCategories, type Extracurricular } from '@/data/extracurriculars';
import { Reveal } from '@/components/shared/reveal';
import { CalendarDays, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

function ProgramCard({ item }: { item: Extracurricular }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="group h-full overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5">
        <div className="relative h-48 overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" />
          <span className="absolute top-3 left-3 rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold text-navy-900">
            {item.category}
          </span>
        </div>
        <div className="p-6">
          <h3 className="font-heading text-lg font-semibold text-navy-800">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-navy-600">{item.description}</p>
          <div className="mt-4 flex flex-col gap-2 text-xs text-navy-500">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-3.5 w-3.5 text-gold-600" />
              {item.schedule}
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-3.5 w-3.5 text-gold-600" />
              {item.grades}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProgramsGrid() {
  const [active, setActive] = useState<string>('All');

  const filtered = active === 'All'
    ? extracurriculars
    : extracurriculars.filter((e) => e.category === active);

  return (
    <section className="section-py">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Extracurricular</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            Programs beyond the classroom
          </h2>
          <p className="mt-4 text-navy-600">
            Sixteen programs across sports, arts, clubs, and STEM — there is something here for every passion.
          </p>
        </Reveal>

        {/* Filter tabs */}
        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap justify-center gap-2">
            {programCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={cn(
                  'rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300',
                  active === cat
                    ? 'bg-navy-800 text-white shadow-md'
                    : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-10 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((item) => (
                <ProgramCard key={item.id} item={item} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
