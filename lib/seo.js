import { pages, seo, site } from '@/data/websiteContent';

/** Builds Next.js metadata for an inner page from data/websiteContent.js. */
export function pageMetadata(key, image, path) {
  const page = pages[key];
  return {
    title: page.seoTitle,
    description: page.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      title: `${page.seoTitle} | ${site.name}`,
      description: page.seoDescription,
      url: path,
      images: [{ url: image.src, alt: image.alt }],
    },
    twitter: { title: `${page.seoTitle} | ${site.name}`, description: page.seoDescription },
  };
}

export const routes = ['/', '/about', '/stay', '/experiences', '/gallery', '/location', '/contact'];
export { seo };
