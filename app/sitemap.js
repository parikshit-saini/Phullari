import { site } from '@/data/websiteContent';
export const dynamic = 'force-static';
import { routes } from '@/lib/seo';

export default function sitemap() {
  return routes.map((r) => ({
    url: `${site.url}${r === '/' ? '' : r}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: r === '/' ? 1 : 0.8,
  }));
}
