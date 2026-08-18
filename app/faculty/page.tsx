import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { FacultyGrid } from '@/components/faculty/faculty-grid';

export const metadata: Metadata = {
  title: 'Faculty & Staff',
  description:
    'Meet the BrainSmart School faculty — certified, passionate educators across leadership, humanities, STEM, arts, world languages, and athletics.',
};

export default function FacultyPage() {
  return (
    <>
      <PageHero
        eyebrow="Faculty"
        title="Meet our educators"
        description="Passionate, certified teachers who know each student as a learner and as a person — with a 9:1 student-teacher ratio."
        image="https://picsum.photos/seed/883f1403b7/1920/1267"
      />
      <FacultyGrid />
    </>
  );
}
