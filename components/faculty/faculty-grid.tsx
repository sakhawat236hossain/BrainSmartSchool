'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { faculty, facultyDepartments, type FacultyMember } from '@/data/faculty';
import { Reveal } from '@/components/shared/reveal';
import { Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

function FacultyCard({ member }: { member: FacultyMember }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="group relative h-full overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5">
        <div className="relative h-72 overflow-hidden">
          <img
            src={member.photo}
            alt={member.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <span className="inline-block rounded-full bg-gold-500 px-3 py-0.5 text-[11px] font-semibold text-navy-900">
              {member.department}
            </span>
            <h3 className="mt-2 font-heading text-lg font-bold text-white">{member.name}</h3>
            <p className="text-sm text-navy-100">{member.title}</p>
          </div>
        </div>

        {/* Bio overlay on hover */}
        <div className="relative">
          <div className="p-5">
            <p className="text-sm leading-relaxed text-navy-600">{member.bio}</p>
            <a
              href={`mailto:${member.email}`}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-gold-600 transition-colors hover:text-gold-700"
            >
              <Mail className="h-3.5 w-3.5" />
              {member.email}
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function FacultyGrid() {
  const [active, setActive] = useState<string>('All');
  const [loading, setLoading] = useState(false);

  const handleFilter = (dept: string) => {
    setLoading(true);
    setActive(dept);
    setTimeout(() => setLoading(false), 200);
  };

  const filtered = active === 'All'
    ? faculty
    : faculty.filter((f) => f.department === active);

  return (
    <section className="section-py">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Our People</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            Meet our educators
          </h2>
          <p className="mt-4 text-navy-600">
            Certified, passionate, and experienced — our faculty are the heart of BrainSmart.
          </p>
        </Reveal>

        {/* Filter tabs */}
        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap justify-center gap-2">
            {facultyDepartments.map((dept) => (
              <button
                key={dept}
                onClick={() => handleFilter(dept)}
                className={cn(
                  'rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300',
                  active === dept
                    ? 'bg-navy-800 text-white shadow-md'
                    : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                )}
              >
                {dept}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-10 min-h-[400px]">
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="animate-pulse rounded-2xl border border-navy-100 bg-white">
                  <div className="h-72 rounded-t-2xl bg-navy-100" />
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-3/4 rounded bg-navy-100" />
                    <div className="h-3 w-1/2 rounded bg-navy-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((member) => (
                  <FacultyCard key={member.id} member={member} />
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
