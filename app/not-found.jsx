import PageHero from '@/components/PageHero/PageHero';
import Button from '@/components/ui/Button';
import { images } from '@/data/images';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <>
      <PageHero image={images.moment} label="404" lead="This path" accent="leads nowhere." intro="The page you were looking for doesn’t exist. Let’s get you back to the hillside." size="compact" />
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem 1rem' }}>
        <Button href="/">Back to home</Button>
      </div>
    </>
  );
}
