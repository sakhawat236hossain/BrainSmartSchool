import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { CurriculumTabs } from '@/components/academics/curriculum-tabs';
import { Methodology } from '@/components/academics/methodology';
import { AcademicsCta } from '@/components/academics/academics-cta';

export const metadata: Metadata = {
  title: 'Academics',
  description:
    'Explore the BrainSmart School curriculum by grade level — Primary, Middle, and Secondary — including subjects, teaching methodology, and academic highlights.',
};

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="A curriculum that grows with your child"
        description="From Primary to Secondary, our academic program balances rigor, curiosity, and care — preparing students for college and a life of purpose."
        image="https://picsum.photos/seed/9061360142/1920/1267"
      />
      <CurriculumTabs />
      <Methodology />
      <AcademicsCta />
    </>
  );
}
