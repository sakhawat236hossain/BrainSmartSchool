'use client';

import { Reveal, Stagger, StaggerItem } from '@/components/shared/reveal';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { curriculumLevels } from '@/data/academics';
import {
  BookOpen, Calculator, FlaskConical, Globe, Palette, Activity,
  Library, Heart, Languages, Cpu, Briefcase, GraduationCap,
  Check,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  BookOpen, Calculator, FlaskConical, Globe, Palette, Activity,
  Library, Heart, Languages, Cpu, Briefcase, GraduationCap,
};

export function CurriculumTabs() {
  return (
    <section className="section-py">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">Curriculum</span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 md:text-4xl text-balance">
            A curriculum for every stage
          </h2>
          <p className="mt-4 text-navy-600">
            Explore what students learn at each level — from Kindergarten through graduation.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <Tabs defaultValue={curriculumLevels[0].id} className="w-full">
            <TabsList className="flex w-full justify-center gap-1 rounded-xl bg-navy-50 p-1.5">
              {curriculumLevels.map((level) => (
                <TabsTrigger
                  key={level.id}
                  value={level.id}
                  className="flex-1 rounded-lg px-4 py-2 text-sm font-semibold text-navy-600 transition-all data-[state=active]:bg-white data-[state=active]:text-navy-800 data-[state=active]:shadow-sm"
                >
                  {level.label}
                  <span className="ml-1.5 hidden text-xs font-normal text-navy-400 sm:inline">{level.gradeRange}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {curriculumLevels.map((level) => (
              <TabsContent key={level.id} value={level.id} className="mt-8">
                <div className="grid gap-8 lg:grid-cols-2">
                  {/* Overview + image */}
                  <div>
                    <div className="relative overflow-hidden rounded-2xl shadow-lg shadow-navy-900/10">
                      <img
                        src={level.image}
                        alt={level.label}
                        className="aspect-[16/10] w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
                      <div className="absolute bottom-4 left-4">
                        <span className="rounded-full bg-gold-500 px-3 py-1 text-xs font-semibold text-navy-900">
                          {level.gradeRange}
                        </span>
                      </div>
                    </div>
                    <p className="mt-5 text-navy-600 leading-relaxed">{level.overview}</p>
                    <ul className="mt-4 space-y-2">
                      {level.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2 text-sm text-navy-700">
                          <Check className="h-4 w-4 shrink-0 text-gold-500" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Subjects grid */}
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-navy-800">Subjects Offered</h3>
                    <Stagger className="mt-4 grid gap-3 sm:grid-cols-2" stagger={0.06}>
                      {level.subjects.map((subject) => {
                        const Icon = iconMap[subject.icon] ?? BookOpen;
                        return (
                          <StaggerItem key={subject.name}>
                            <div className="flex items-center gap-3 rounded-xl border border-navy-100 bg-white p-4 transition-all duration-300 hover:border-gold-300 hover:shadow-md hover:shadow-navy-900/5">
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-700">
                                <Icon className="h-4.5 w-4.5" />
                              </span>
                              <span className="text-sm font-medium text-navy-700">{subject.name}</span>
                            </div>
                          </StaggerItem>
                        );
                      })}
                    </Stagger>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  );
}
