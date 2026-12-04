import { lazy, Suspense, useEffect, useState } from 'react';
import { ABOUT_HASH, CLIENTS_HASH, CONTACT_HASH } from '@/lib/routes';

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

  let page = <Home />;
  if (hash === CONTACT_HASH) page = <ContactPage />;
  else if (hash === ABOUT_HASH) page = <AboutPage />;
  else if (hash === CLIENTS_HASH || hash.startsWith(CLIENTS_PREFIX)) page = <ClientsPage />;
  if (hash.startsWith(BLOG_PREFIX)) {
    page = <BlogDetailPage slug={hash.slice(BLOG_PREFIX.length)} />;
  }

  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f8fafc]" aria-busy="true" />}>
      {page}
    </Suspense>
  );
}

export default App;
