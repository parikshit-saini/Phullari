import PageHero from '@/components/PageHero/PageHero';
import About from '@/components/About/About';
import Introduction from '@/components/Introduction/Introduction';
import Moment from '@/components/Moment/Moment';
import CtaBand from '@/components/CtaBand/CtaBand';
import { pages } from '@/data/websiteContent';
import { images } from '@/data/images';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('about', images.pageAbout, '/about');

export default function AboutPage() {
  const p = pages.about;
  return (
    <>
      <PageHero image={images.pageAbout} label={p.label} lead={p.lead} accent={p.accent} intro={p.intro} />
      <About />
      <Introduction />
      <Moment />
      <CtaBand />
    </>
  );
}
