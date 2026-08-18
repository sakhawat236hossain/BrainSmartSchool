'use client';

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/shared/reveal';
import { testimonials } from '@/data/testimonials';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const count = testimonials.length;

  const paginate = useCallback((dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + count) % count);
  }, [count]);

  useEffect(() => {
    const id = setInterval(() => paginate(1), 6000);
    return () => clearInterval(id);
  }, [paginate]);

  const active = testimonials[index];

  return (
    <section className="section-py bg-navy-900 text-white overflow-hidden">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">Voices of BrainSmart</span>
          <h2 className="mt-3 font-heading text-3xl font-bold md:text-4xl text-balance">
            Stories from our community
          </h2>
        </Reveal>

        <div className="relative mx-auto mt-12 max-w-3xl">
          <Quote className="mx-auto h-10 w-10 text-gold-500/60" />
          <div className="relative mt-6 min-h-[220px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active.id}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <p className="text-lg leading-relaxed text-navy-100 md:text-xl">“{active.quote}”</p>
                <div className="mt-6 flex items-center justify-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-500 text-sm font-bold text-navy-900">
                    {active.initials}
                  </span>
                  <div className="text-left">
                    <div className="font-heading text-sm font-semibold text-white">{active.name}</div>
                    <div className="text-xs text-gold-400">{active.role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => paginate(-1)} aria-label="Previous testimonial" className="text-navy-200 hover:bg-navy-800 hover:text-white">
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-6 bg-gold-500' : 'w-2 bg-navy-600 hover:bg-navy-500'}`}
                />
              ))}
            </div>
            <Button variant="ghost" size="icon" onClick={() => paginate(1)} aria-label="Next testimonial" className="text-navy-200 hover:bg-navy-800 hover:text-white">
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
