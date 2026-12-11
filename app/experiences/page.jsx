import PageHero from '@/components/PageHero/PageHero';
import ExperienceSection from '@/components/ExperienceSection/ExperienceSection';
import CommonRoom from '@/components/CommonRoom/CommonRoom';
import CtaBand from '@/components/CtaBand/CtaBand';
import { pages } from '@/data/websiteContent';
import { images } from '@/data/images';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('experiences', images.pageExperiences, '/experiences');

export default function ExperiencesPage() {
  const p = pages.experiences;
  return (
    <>
      <PageHero image={images.pageExperiences} label={p.label} lead={p.lead} accent={p.accent} intro={p.intro} />
      <ExperienceSection />
      <CommonRoom />
      <CtaBand />
    </>
  );
}
