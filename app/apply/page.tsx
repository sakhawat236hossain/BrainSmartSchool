import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { TrustSignals } from '@/components/apply/trust-signals';
import { InquiryForm } from '@/components/apply/inquiry-form';
import { PostApplySteps } from '@/components/apply/post-apply-steps';

export const metadata: Metadata = {
  title: 'Apply Now',
  description:
    'Submit an inquiry to apply to BrainSmart School. Our admissions team will contact you within two business days.',
};

export default function ApplyPage() {
  return (
    <>
      <PageHero
        eyebrow="Apply Now"
        title="Take the first step"
        description="Complete the inquiry form below and our admissions team will be in touch within two business days. Applications for 2026 – 2027 are now open."
        image="https://picsum.photos/seed/8a25e4704f/1920/1267"
      />
      <TrustSignals />
      <section className="section-py">
        <div className="container-page">
          <InquiryForm />
        </div>
      </section>
      <PostApplySteps />
    </>
  );
}
