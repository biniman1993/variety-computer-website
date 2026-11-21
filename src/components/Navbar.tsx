import { Mail, Phone, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';
import { ABOUT_HASH, CLIENTS_HASH, CONTACT_HASH } from '@/lib/routes';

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
        <header className={`fixed inset-x-0 top-0 z-50 border-b-[0.2px] border-white/10 transition-all duration-300 ${isScrolled ? 'bg-[#030609]/85 shadow-[0_6px_24px_rgba(0,0,0,0.18)] backdrop-blur-md' : 'bg-transparent shadow-none backdrop-blur-0'}`}>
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
                className={`relative py-2 text-[15px] font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#ff4500] after:transition-all hover:text-[#ff4500] hover:after:w-full ${isActive ? 'text-[#ff4500]' : 'text-white/90'}`}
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
            href="tel:+25191145127"
            className="group inline-flex items-center gap-2 rounded-full border border-[#ffffff]  px-4 py-1.5 text-[13px] font-semibold text-[#ffffff] transition-all duration-300 hover:bg-transparent hover:text-[#ff4500] hover:shadow-[0_0_15px_rgba(255,69,0,0.4)]"
          >
            <Phone size={14} className="text-[#ffffff] transition-colors group-hover:text-[#ff4500]" />
            <span className="hidden xl:inline">+251911145127</span>
          </a>

          {/* Email Button */}
          <a
            href="mailto:varietycomputerplc@gmail.com"
            className="group inline-flex items-center gap-2 rounded-full border border-[#ffffff] px-4 py-1.5 text-[13px] font-semibold text-[#ffffff] transition-all duration-300 hover:bg-transparent hover:text-[#ff4500] hover:shadow-[0_0_15px_rgba(255,69,0,0.4)]"
          >
            <Mail size={14} className="text-white transition-colors group-hover:text-[#ff4500]" />
            <span className="hidden xl:inline">varietycomputerplc@gmail.com</span>
          </a>
          
        </div>

        {/* Mobile/Tablet Hamburger Menu Button */}
        <button type="button" className="text-white lg:hidden ml-4" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* Mobile/Tablet Dropdown */}
      {open && (
        <nav className="border-t border-white/10 bg-[#030609] px-6 py-5 lg:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-5">
            {links.map((link) => {
              const isActive = activeLink === link;
              return (
                <a
                  key={link}
                  href={hrefFor(link)}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`border-l-2 pl-3 text-base transition-colors ${isActive ? 'border-[#ff4500] text-[#ff4500]' : 'border-transparent text-white hover:text-[#ff4500]'}`}
                >
                  {link}
                </a>
              );
            })}
            <a href="tel:+25191145127" className="text-base text-[#ff4500] sm:hidden">+251911145127</a>
          </div>
        </nav>
      )}
    </header>
  );
}
