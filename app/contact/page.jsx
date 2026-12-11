import PageHero from '@/components/PageHero/PageHero';
import Reservation from '@/components/Reservation/Reservation';
import { pages } from '@/data/websiteContent';
import { images } from '@/data/images';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('contact', images.pageContact, '/contact');

export default function ContactPage() {
  const p = pages.contact;
  return (
    <>
      <PageHero image={images.pageContact} label={p.label} lead={p.lead} accent={p.accent} intro={p.intro} size="compact" />
      <Reservation />
    </>
  );
}
