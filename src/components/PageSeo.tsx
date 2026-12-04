import { useEffect } from 'react';
import { getBlogPost } from '@/lib/blogPosts';
import { ABOUT_PATH, BLOG_PATH, CLIENTS_PATH, CONTACT_PATH } from '@/lib/routes';

const SITE = 'https://www.varietycomputerplc.com';

interface SeoRoute {
  path: string;
  isAbout: boolean;
  isContact: boolean;
  isClients: boolean;
  blogSlug: string;
}

function setMeta(selector: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    const [attribute, value] = selector.match(/\[(name|property)="([^"]+)"\]/)?.slice(1) ?? [];
    if (!attribute || !value) return;
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function PageSeo({ route }: { route: SeoRoute }) {
  useEffect(() => {
    const post = route.blogSlug ? getBlogPost(route.blogSlug) : undefined;
    let canonicalPath = '/';
    let title = 'Variety Computer PLC | IT Equipment Supplier in Ethiopia';
    let description = 'Variety Computer PLC supplies computers, laptops, printers, servers, networking equipment and office technology to businesses and institutions in Addis Ababa, Ethiopia.';
    let pageName = 'Home';

    if (route.isAbout) {
      canonicalPath = ABOUT_PATH;
      pageName = 'About';
      title = 'About Variety Computer PLC | Technology Solutions in Ethiopia';
      description = 'Variety Computer PLC supplies computers, printers, networking equipment and technology solutions to businesses and institutions in Addis Ababa, Ethiopia.';
    } else if (route.isContact) {
      canonicalPath = CONTACT_PATH;
      pageName = 'Contact';
      title = 'Contact Variety Computer PLC | Addis Ababa, Ethiopia';
      description = 'Contact Variety Computer PLC in Addis Ababa for computers, laptops, printers, office equipment, networking products and IT solutions.';
    } else if (route.isClients) {
      canonicalPath = CLIENTS_PATH;
      pageName = 'Clients';
      title = 'Our Clients | Variety Computer PLC Ethiopia';
      description = 'See organizations and institutions served by Variety Computer PLC, an IT equipment and technology supplier in Ethiopia.';
    } else if (post) {
      canonicalPath = `${BLOG_PATH}${post.slug}/`;
      pageName = post.title;
      title = `${post.title} | Variety Computer PLC`;
      description = post.intro.slice(0, 155).trimEnd();
    }

    const canonical = `${SITE}${canonicalPath}`;
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[name="robots"]', route.blogSlug && !post ? 'noindex, follow' : 'index, follow');
    setMeta('meta[property="og:type"]', post ? 'article' : 'website');
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonical);
    setMeta('meta[property="og:image"]', post?.image ?? `${SITE}/vcp-favicon.png`);
    setMeta('meta[name="twitter:card"]', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', post?.image ?? `${SITE}/vcp-favicon.png`);

    let canonicalElement = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalElement) {
      canonicalElement = document.createElement('link');
      canonicalElement.rel = 'canonical';
      document.head.appendChild(canonicalElement);
    }
    canonicalElement.href = canonical;

    const oldBreadcrumb = document.getElementById('page-breadcrumb-schema');
    oldBreadcrumb?.remove();
    if (pageName !== 'Home') {
      const breadcrumb = document.createElement('script');
      breadcrumb.id = 'page-breadcrumb-schema';
      breadcrumb.type = 'application/ld+json';
      breadcrumb.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
          { '@type': 'ListItem', position: 2, name: pageName, item: canonical },
        ],
      });
      document.head.appendChild(breadcrumb);
    }
  }, [route.path, route.isAbout, route.isContact, route.isClients, route.blogSlug]);

  return null;
}
