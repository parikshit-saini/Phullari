import Hero from '@/components/Hero/Hero';
import Introduction from '@/components/Introduction/Introduction';
import StaySection from '@/components/StaySection/StaySection';
import ExperienceSection from '@/components/ExperienceSection/ExperienceSection';
import Moment from '@/components/Moment/Moment';
import GalleryTeaser from '@/components/GalleryTeaser/GalleryTeaser';
import CtaBand from '@/components/CtaBand/CtaBand';
import { seo, site } from '@/data/websiteContent';

// Structured data: only confirmed facts. Add telephone, geo and priceRange once available.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  name: site.name,
  description: seo.description,
  url: site.url,
  image: `${site.url}/images/wide/spring-0534.jpg`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: site.locality,
    addressRegion: site.region,
    addressCountry: site.country,
  },
  amenityFeature: [
    'Farmland',
    'Open lawn',
    'Badminton area',
    'Outdoor seating',
    'Common room with mini theatre',
    'Reading corner',
    'Indoor games',
  ].map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Introduction />
      <StaySection preview />
      <ExperienceSection preview />
      <Moment />
      <GalleryTeaser />
      <CtaBand />
    </>
  );
}
