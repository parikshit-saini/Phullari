import PageHero from '@/components/PageHero/PageHero';
import Gallery from '@/components/Gallery/Gallery';
import CtaBand from '@/components/CtaBand/CtaBand';
import { pages } from '@/data/websiteContent';
import { images } from '@/data/images';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('gallery', images.pageGallery, '/gallery');

export default function GalleryPage() {
  const p = pages.gallery;
  return (
    <>
      <PageHero image={images.pageGallery} label={p.label} lead={p.lead} accent={p.accent} intro={p.intro} size="compact" />
      <Gallery />
      <CtaBand />
    </>
  );
}
