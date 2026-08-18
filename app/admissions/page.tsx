import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { AdmissionProcess } from '@/components/admissions/admission-process';
import { Eligibility } from '@/components/admissions/eligibility';
import { FeeStructure } from '@/components/admissions/fee-structure';
import { AdmissionFaq } from '@/components/admissions/admission-faq';

export const metadata: Metadata = {
  title: 'Admissions',
  description:
    'Learn about the BrainSmart School admission process, eligibility by grade, tuition and fees, and frequently asked questions.',
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Begin your BrainSmart journey"
        description="A clear, supportive admissions process from first inquiry to first day of school — we guide you through every step."
        image="https://picsum.photos/seed/cff4d8aa67/1920/1267"
      />
      <AdmissionProcess />
      <Eligibility />
      <FeeStructure />
      <AdmissionFaq />
    </>
  );
}
