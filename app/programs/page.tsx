import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { ProgramsGrid } from '@/components/programs/programs-grid';

export const metadata: Metadata = {
  title: 'Programs & Extracurricular',
  description:
    'Explore BrainSmart School’s extracurricular programs — sports, arts, clubs, and STEM — with 16 offerings across all grade levels.',
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Beyond the classroom"
        description="Athletics, the arts, clubs, and STEM — the programs that make school life vibrant and help every student find their spark."
        image="https://picsum.photos/seed/a7d6a423e5/1920/1267"
      />
      <ProgramsGrid />
    </>
  );
}
