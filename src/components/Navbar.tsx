import { Mail, Phone, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';
import { ABOUT_HASH, CLIENTS_HASH, CONTACT_HASH } from '@/lib/routes';
import { COMPANY } from '@/lib/company';

const links = ['Home', 'About', 'Products', 'Clients', 'Contact', 'Blog'];

const routeHashes: Record<string, string> = {
  Home: '#home',
  About: ABOUT_HASH,
  Products: '#products-range',
  Clients: CLIENTS_HASH,
  Contact: CONTACT_HASH,
  Blog: '#blog',
};

const hrefFor = (link: string) => routeHashes[link];

function getActiveLink(hash: string): string {
  if (hash === ABOUT_HASH) return 'About';
  if (hash === '#products-range') return 'Products';
  if (hash === CLIENTS_HASH || hash.startsWith(`${CLIENTS_HASH}/`)) return 'Clients';
  if (hash === CONTACT_HASH) return 'Contact';
  if (hash === '#blog' || hash.startsWith('#blog/')) return 'Blog';
  return 'Home';
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(() => getActiveLink(window.location.hash));
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 10);

  useEffect(() => {
    const handleHashChange = () => setActiveLink(getActiveLink(window.location.hash));
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
        <header className={`mobile-responsive-navbar fixed inset-x-0 top-0 z-50 border-b-[0.2px] border-white/10 transition-all duration-300 ${isScrolled ? 'bg-[#030609]/85 shadow-[0_6px_24px_rgba(0,0,0,0.18)] backdrop-blur-md' : 'bg-transparent shadow-none backdrop-blur-0'}`}>
      {/* CHANGED: Removed max-w-[1240px] and increased padding (px-8 lg:px-12) to use the full screen width */}
      <div className="mx-auto flex h-[80px] w-full items-center justify-between px-6 lg:px-12">
        
        {/* LEFT: BrandMark */}
        <div className="flex-shrink-0">
          <BrandMark />
        </div>

        {/* CENTER: Navigation Links */}
        <nav className="hidden flex-1 items-center justify-center gap-8 lg:flex" aria-label="Primary navigation">
          {links.map((link) => {
            const isActive = activeLink === link;
            return (
              <a
                key={link}
                href={hrefFor(link)}
                aria-current={isActive ? 'page' : undefined}
                className={`gradient-nav-link relative py-2 text-[15px] font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:transition-all hover:after:w-full ${isActive ? 'is-active' : 'text-white/90'}`}
              >
                {link}
              </a>
            );
          })}
        </nav>

              {/* RIGHT: Phone and Email Buttons */}
        <div className="hidden items-center gap-5 sm:flex flex-shrink-0">
          
          {/* Phone Button */}
          <a
            href={`tel:${COMPANY.phoneTel}`}
            className="gradient-nav-contact group inline-flex items-center gap-2 rounded-full border border-white px-4 py-1.5 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-transparent hover:shadow-[0_0_15px_rgba(255,69,0,0.3)]"
          >
            <Phone size={14} className="nav-contact-icon text-white transition-colors" />
            <span className="nav-contact-label hidden xl:inline">{COMPANY.phone}</span>
          </a>

          {/* Email Button */}
          <a
            href={`mailto:${COMPANY.email}`}
            className="gradient-nav-contact group inline-flex items-center gap-2 rounded-full border border-white px-4 py-1.5 text-[13px] font-semibold text-white transition-all duration-300 hover:bg-transparent hover:shadow-[0_0_15px_rgba(255,69,0,0.3)]"
          >
            <Mail size={14} className="nav-contact-icon text-white transition-colors" />
            <span className="nav-contact-label hidden xl:inline">{COMPANY.email}</span>
          </a>
          
        </div>

        {/* Mobile/Tablet Hamburger Menu Button */}
        <button type="button" className="text-white lg:hidden ml-4" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* Mobile/Tablet Dropdown */}
      {open && (
        <nav className="mobile-nav-panel border-t border-white/10 px-6 py-5 lg:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-5">
            {links.map((link) => {
              const isActive = activeLink === link;
              return (
                <a
                  key={link}
                  href={hrefFor(link)}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`gradient-nav-link border-l-2 pl-3 text-base transition-colors ${isActive ? 'is-active border-[#ff4500]' : 'border-transparent text-white'}`}
                >
                  {link}
                </a>
              );
            })}
            <a href={`tel:${COMPANY.phoneTel}`} className="gradient-nav-contact text-base sm:hidden">{COMPANY.phone}</a>
          </div>
        </nav>
      )}
    </header>
  );
}
