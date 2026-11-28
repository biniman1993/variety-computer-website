import { ArrowRight, Search } from 'lucide-react';
import { HeroHeadlineRotator } from './HeroHeadlineRotator';
import { HeroTextRotator } from './HeroTextRotator';
import { Navbar } from './Navbar';
import { SearchTypewriter } from './SearchTypewriter';
import { SocialRail } from './SocialRail';
import heroImage from '../assets/heo image.jpeg';
import { CONTACT_HASH } from '../lib/routes';

export function Hero() {
  return (
    <main id="home" className="relative min-h-screen overflow-hidden bg-[#05070a] text-white">
      {/* Background Image with smooth scale animation */}
      <img
        src={heroImage}
        alt=""
        className="hero-background absolute inset-0 h-full w-full object-cover opacity-80"
      />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,6,9,0.75)_0%,rgba(7,26,53,0.65)_50%,rgba(7,26,53,0.95)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />

      <Navbar />

      {/* Decorative vertical line */}
      <div className="pointer-events-none absolute bottom-[180px] left-[35px] top-[80px] z-10 hidden w-px bg-gradient-to-b from-white/30 to-white/5 sm:block lg:left-[51px]" aria-hidden="true" />

      {/* Hero Content */}
      <section className="relative z-10 mx-auto flex min-h-screen max-w-[1100px] items-center justify-center px-6 pb-5 pt-24 text-center sm:pt-24">
        <div className="flex w-full flex-col items-center">
          
          {/* Staggered Animation Wrapper */}
          <div className="hero-enter hero-enter-1">
            <p className="mb-4 inline-block rounded-full border border-[#ff4500]/30 bg-[#ff4500]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff4500] shadow-[0_0_20px_rgba(255,69,0,0.15)] backdrop-blur-sm">
              Variety Computer PLC
            </p>
          </div>

          <HeroHeadlineRotator />

          <div className="hero-enter hero-enter-3 w-full">
            <HeroTextRotator />
          </div>

          {/* Search Bar (Brought back and styled) */}
          <div className="hero-enter hero-enter-4 mt-8 flex h-[52px] w-full max-w-[420px] items-center rounded-full border border-white/20 bg-white/5 px-5 text-left shadow-[0_4px_20px_rgba(0,0,0,0.25)] backdrop-blur-md transition-colors hover:border-[#ff4500]/50">
            <Search size={20} strokeWidth={2.2} className="mr-3 shrink-0 text-[#ff4500]" />
            <SearchTypewriter />
          </div>

          {/* Action Buttons */}
          <div className="hero-enter hero-enter-5 mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#products-range"
              className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#ff4500] px-8 py-3 text-[15px] font-bold shadow-[0_8px_30px_rgba(255,69,0,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff5e1f] hover:shadow-[0_12px_40px_rgba(255,69,0,0.4)]"
            >
              Explore Products
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={CONTACT_HASH}
              className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-white/30 bg-transparent px-8 py-3 text-[15px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/10"
            >
              Contact Our Team
            </a>
          </div>

        </div>
      </section>

      <SocialRail />
      <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-gradient-to-r from-transparent via-[#ff4500] to-transparent opacity-80" />
    </main>
  );
}
