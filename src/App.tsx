import { lazy, startTransition, Suspense, useEffect, useState } from 'react';
import { ABOUT_HASH, ABOUT_PATH, BLOG_PATH, CLIENTS_HASH, CLIENTS_PATH, CONTACT_HASH, CONTACT_PATH } from '@/lib/routes';
import { PageSeo } from '@/components/PageSeo';

const AboutPage = lazy(() => import('@/pages/AboutPage').then(({ AboutPage }) => ({ default: AboutPage })));
const BlogDetailPage = lazy(() => import('@/pages/BlogDetailPage').then(({ BlogDetailPage }) => ({ default: BlogDetailPage })));
const ContactPage = lazy(() => import('@/pages/ContactPage').then(({ ContactPage }) => ({ default: ContactPage })));
const ClientsPage = lazy(() => import('@/pages/ClientsPage').then(({ ClientsPage }) => ({ default: ClientsPage })));
const Home = lazy(() => import('@/pages/Home').then(({ Home }) => ({ default: Home })));

const BLOG_PREFIX = '#blog/';
const CLIENTS_PREFIX = `${CLIENTS_HASH}/`;

function App() {
  const [location, setLocation] = useState(() => ({
    pathname: window.location.pathname,
    hash: window.location.hash,
  }));
  const { pathname, hash } = location;

  useEffect(() => {
    const syncLocation = () => startTransition(() => setLocation({ pathname: window.location.pathname, hash: window.location.hash }));
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>('a[href]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin) return;
      if (destination.pathname === window.location.pathname) {
        if (destination.search !== window.location.search) return;
        if (destination.hash === window.location.hash) event.preventDefault();
        return;
      }

      event.preventDefault();
      window.history.pushState({}, '', destination.href);
      startTransition(() => setLocation({ pathname: destination.pathname, hash: destination.hash }));
    };

    window.addEventListener('hashchange', syncLocation);
    window.addEventListener('popstate', syncLocation);
    document.addEventListener('click', handleClick);
    return () => {
      window.removeEventListener('hashchange', syncLocation);
      window.removeEventListener('popstate', syncLocation);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  useEffect(() => {
    if (hash === CONTACT_HASH || hash === ABOUT_HASH || hash === CLIENTS_HASH || hash.startsWith(BLOG_PREFIX)) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }
    const target = hash.startsWith(CLIENTS_PREFIX)
      ? hash.slice(CLIENTS_PREFIX.length)
      : hash.slice(1);
    if (target) document.getElementById(target)?.scrollIntoView();
  }, [hash]);

  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  const path = pathname.replace(/\/$/, '') || '/';
  const pathBlogSlug = path.startsWith(BLOG_PATH) ? path.slice(BLOG_PATH.length) : '';
  const hashBlogSlug = hash.startsWith(BLOG_PREFIX) ? hash.slice(BLOG_PREFIX.length) : '';
  const blogSlug = pathBlogSlug || hashBlogSlug;
  const isContact = path === CONTACT_PATH.slice(0, -1) || hash === CONTACT_HASH;
  const isAbout = path === ABOUT_PATH.slice(0, -1) || hash === ABOUT_HASH;
  const isClients = path === CLIENTS_PATH.slice(0, -1) || hash === CLIENTS_HASH || hash.startsWith(CLIENTS_PREFIX);

  let page = <Home />;
  if (isContact) page = <ContactPage />;
  else if (isAbout) page = <AboutPage />;
  else if (isClients) page = <ClientsPage />;
  if (blogSlug) page = <BlogDetailPage slug={blogSlug} />;
  const routeKey = blogSlug ? `blog:${blogSlug}` : isContact ? 'contact' : isAbout ? 'about' : isClients ? 'clients' : 'home';

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f8fafc]" aria-busy="true" />}>
      <PageSeo route={{ path, isAbout, isContact, isClients, blogSlug }} />
      <div key={routeKey} className="route-transition">{page}</div>
    </Suspense>
  );
}

export default App;
