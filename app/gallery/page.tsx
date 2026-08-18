import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { GalleryGrid } from '@/components/gallery/gallery-grid';

export const metadata: Metadata = {
  title: 'Gallery',
  description:
    'Browse photos of campus life at BrainSmart School — campus, classrooms, events, and sports. Click any photo to view full size.',
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Life at BrainSmart"
        description="A glimpse of campus, classrooms, events, and the everyday joy of learning. Click any photo to expand."
        image="https://picsum.photos/seed/d43076f479/1920/1267"
      />
      <GalleryGrid />
    </>
  );
}
