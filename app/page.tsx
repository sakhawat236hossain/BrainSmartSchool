import type { Metadata } from 'next';
import { Hero } from '@/components/home/hero';
import { TrustBadges } from '@/components/home/trust-badges';
import { StatsBar } from '@/components/home/stats-bar';
import { WhyChooseUs } from '@/components/home/why-choose-us';
import { FeaturedPrograms } from '@/components/home/featured-programs';
import { Testimonials } from '@/components/home/testimonials';
import { NewsPreview } from '@/components/home/news-preview';
import { CtaBanner } from '@/components/home/cta-banner';

export const metadata: Metadata = {
  title: 'Home',
  description:
    'BrainSmart School — a premier K-12 school where curiosity meets excellence. Small classes, world-class faculty, and a future-ready curriculum.',
};

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <StatsBar />
      <WhyChooseUs />
      <FeaturedPrograms />
      <Testimonials />
      <NewsPreview />
      <CtaBanner />
    </>
  );
}
