import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { MissionVision } from '@/components/about/mission-vision';
import { OurStory } from '@/components/about/our-story';
import { CoreValues } from '@/components/about/core-values';
import { Leadership } from '@/components/about/leadership';
import { Timeline } from '@/components/about/timeline';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about BrainSmart School’s 30-year history, mission, vision, core values, leadership, and milestones from founding to today.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Three decades of nurturing curious minds"
        description="Founded in 1995, BrainSmart School has grown into one of the region's most respected K-12 institutions — where every child is known, challenged, and inspired."
        image="https://picsum.photos/seed/4921e12332/1920/1267"
      />
      <MissionVision />
      <OurStory />
      <CoreValues />
      <Leadership />
      <Timeline />
    </>
  );
}
