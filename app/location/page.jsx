import PageHero from '@/components/PageHero/PageHero';
import Location from '@/components/Location/Location';
import CtaBand from '@/components/CtaBand/CtaBand';
import { pages } from '@/data/websiteContent';
import { images } from '@/data/images';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('location', images.pageLocation, '/location');

export default function LocationPage() {
  const p = pages.location;
  return (
    <>
      <PageHero image={images.pageLocation} label={p.label} lead={p.lead} accent={p.accent} intro={p.intro} />
      <Location />
      <CtaBand />
    </>
  );
}
