import { lazy, Suspense, useEffect, useState } from 'react';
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
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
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

  const path = window.location.pathname.replace(/\/$/, '') || '/';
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

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f8fafc]" aria-busy="true" />}>
      <PageSeo route={{ path, isAbout, isContact, isClients, blogSlug }} />
      {page}
    </Suspense>
  );
}

export default App;
