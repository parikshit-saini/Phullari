import PageHero from '@/components/PageHero/PageHero';
import StaySection from '@/components/StaySection/StaySection';
import StayDetails from '@/components/StayDetails/StayDetails';
import CtaBand from '@/components/CtaBand/CtaBand';
import { pages } from '@/data/websiteContent';
import { images } from '@/data/images';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('stay', images.pageStay, '/stay');

export default function StayPage() {
  const p = pages.stay;
  return (
    <>
      <PageHero image={images.pageStay} label={p.label} lead={p.lead} accent={p.accent} intro={p.intro} />
      <StaySection />
      <StayDetails />
      <CtaBand />
    </>
  );
}
