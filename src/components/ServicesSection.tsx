import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Laptop, Network, PackageCheck, Printer, Video, Wrench } from 'lucide-react';
import type { ComponentType, CSSProperties } from 'react';
import type { LucideProps } from 'lucide-react';
import displayImage from '@/assets/optimized/display.jpg';
import printersImage from '@/assets/printer/printers.jpeg';
import networkingImage from '@/assets/about images/Comment choisir le protocole approprié pour un client léger _.jpeg';

interface Service {
  title: string;
  description: string;
  image: string;
  icon: ComponentType<LucideProps>;
}

const services: Service[] = [
  {
    title: 'Computer & Laptop Supply',
    description: 'Desktops, laptops and tablets for offices, schools and institutions.',
    image: displayImage,
    icon: Laptop,
  },
  {
    title: 'Printers & Office Equipment',
    description: 'Printers, copiers, scanners and complete office technology.',
    image: printersImage,
    icon: Printer,
  },
  {
    title: 'Video Conferencing Solutions',
    description: 'Conference systems, cameras and servers for connected workplaces.',
    image: 'https://images.pexels.com/photos/7643888/pexels-photo-7643888.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Video,
  },
  {
    title: 'Networking Solutions',
    description: 'Routers, switches and communication equipment for reliable connectivity.',
    image: networkingImage,
    icon: Network,
  },
  {
    title: 'Bulk & Institutional Procurement',
    description: 'Large-scale technology supply for offices, agencies and organizations.',
    image: displayImage,
    icon: PackageCheck,
  },
  {
    title: 'After-Sales Support',
    description: 'Installation guidance, warranty support and responsive assistance.',
    image: 'https://images.pexels.com/photos/37605911/pexels-photo-37605911.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Wrench,
  },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon;

  return (
    <article className="overflow-hidden rounded-3xl border-b-4 border-[#ff4500] bg-white shadow-[0_18px_42px_rgba(17,39,70,0.16)] transition-shadow duration-500 hover:shadow-[0_26px_54px_rgba(255,69,0,0.25)]">
      <div className="group relative h-[250px] overflow-hidden sm:h-[280px]">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071a35]/70 via-transparent to-transparent" />
        <span className="absolute bottom-[-24px] left-5 select-none text-[112px] font-black leading-none text-white/35 sm:left-7 sm:text-[128px]" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="min-h-[178px] px-6 pb-7 pt-6 sm:px-8">
        <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#fff1e9] text-[#ff4500] transition duration-300 hover:rotate-[-8deg] hover:scale-110">
          <Icon size={23} strokeWidth={2} />
        </span>
        <h3 className="text-xl font-extrabold leading-tight tracking-[-0.025em] text-[#112746]">{service.title}</h3>
        <p className="mt-2 text-sm leading-6 text-[#425a76]">{service.description}</p>
      </div>
    </article>
  );
}

export function ServicesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const cards = Array.from(container.children) as HTMLElement[];
    const center = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    cards.forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(cardCenter - center);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setCurrentIndex(closestIndex);
  };

  const goTo = (index: number) => {
    const nextIndex = (index + services.length) % services.length;
    setCurrentIndex(nextIndex);

    const container = scrollRef.current;
    const card = container?.children[nextIndex] as HTMLElement | undefined;
    if (container && card) {
      container.scrollTo({ left: card.offsetLeft - (container.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' });
    }
  };

  const desktopCardStyle = (index: number): CSSProperties => {
    let difference = index - currentIndex;
    if (difference > services.length / 2) difference -= services.length;
    if (difference < -services.length / 2) difference += services.length;

    if (difference === 0) {
      return { transform: 'translateX(0%) scale(1) rotateY(0deg)', zIndex: 30, opacity: 1, cursor: 'default' };
    }
    if (Math.abs(difference) === 1) {
      return {
        transform: `translateX(${difference * 82}%) scale(0.84) rotateY(${difference * -24}deg)`,
        zIndex: 20,
        opacity: 0.76,
        cursor: 'pointer',
      };
    }
    if (Math.abs(difference) === 2) {
      return {
        transform: `translateX(${difference * 76}%) scale(0.68) rotateY(${difference * -32}deg)`,
        zIndex: 10,
        opacity: 0.42,
        cursor: 'pointer',
      };
    }
    return { transform: 'translateX(0%) scale(0.5)', zIndex: 0, opacity: 0, pointerEvents: 'none' };
  };

  return (
    <section id="services" className="overflow-hidden bg-[#f8fafc] py-12 text-[#112746] sm:py-16">
      <div className="mx-auto max-w-[1320px] px-6 text-center sm:px-10 lg:px-12">
        <div className="reveal-up">
          <h2 className="text-[38px] font-extrabold tracking-[-0.06em] sm:text-[52px]">Our Services</h2>
          <span className="mx-auto mt-5 block h-[3px] w-[150px] rounded-full bg-[linear-gradient(90deg,transparent,#ff4500_22%,#ff7a32_50%,#ff4500_78%,transparent)]" />
          <p className="mx-auto mt-5 max-w-[630px] text-[15px] leading-7 text-[#6c829d]">Complete technology solutions for businesses and organizations.</p>
        </div>
      </div>

      <div className="mt-10 lg:hidden">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-9 pt-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ paddingInline: 'calc((100vw - min(78vw, 300px)) / 2)' }}
          aria-label="Our services"
        >
          {services.map((service, index) => (
            <div key={service.title} className="w-[min(78vw,300px)] shrink-0 snap-center">
              <ServiceCard service={service} index={index} />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-6 hidden w-full max-w-[1320px] px-6 lg:block" style={{ perspective: '2000px' }}>
        <div className="relative flex h-[590px] items-center justify-center">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="absolute w-full max-w-[390px] transition-all duration-700 ease-out"
              style={desktopCardStyle(index)}
              onClick={() => goTo(index)}
              role="button"
              tabIndex={index === currentIndex ? 0 : -1}
              aria-label={`Show ${service.title}`}
              aria-hidden={Math.min((index - currentIndex + services.length) % services.length, (currentIndex - index + services.length) % services.length) > 2}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  goTo(index);
                }
              }}
            >
              <ServiceCard service={service} index={index} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-5 px-4 sm:gap-8">
        <button
          type="button"
          onClick={() => goTo(currentIndex - 1)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#ff4500] shadow-lg transition duration-300 hover:scale-110 hover:shadow-xl sm:h-14 sm:w-14"
          aria-label="Previous service"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <div className="flex items-center gap-2.5" aria-label="Choose a service">
          {services.map((service, index) => (
            <button
              key={service.title}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show ${service.title}`}
              aria-current={index === currentIndex ? 'true' : undefined}
              className={`h-2.5 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-8 bg-[#ff4500]' : 'w-2.5 bg-[#cbd5e1] hover:bg-[#94a3b8]'}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(currentIndex + 1)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#ff4500] shadow-lg transition duration-300 hover:scale-110 hover:shadow-xl sm:h-14 sm:w-14"
          aria-label="Next service"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="mx-auto mt-8 flex items-center justify-center gap-4 px-6 text-center text-[13px] font-semibold text-[#6c829d]">
        <span className="h-px w-14 bg-[linear-gradient(90deg,transparent,#ff4500_55%,#ff7a32)] shadow-[0_0_5px_rgba(255,69,0,0.45)]" />
        <span>Explore everything we can do for you</span>
        <span className="h-px w-14 bg-[linear-gradient(90deg,#ff7a32,#ff4500_45%,transparent)] shadow-[0_0_5px_rgba(255,69,0,0.45)]" />
      </div>
    </section>
  );
}
