import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { ContactForm } from '@/components/contact/contact-form';
import { ContactInfo } from '@/components/contact/contact-info';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with BrainSmart School. Send a message, find our address, phone, email, office hours, and follow us on social media.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We’d love to hear from you"
        description="Questions about admissions, programs, or a campus visit? Reach out — we’re here to help."
        image="https://picsum.photos/seed/f82c0729f5/1920/1267"
      />
      <section className="section-py">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-2">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>
    </>
  );
}
